import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Move } from 'chess.js';
import { BoardArea } from '../components/BoardArea';
import { PUZZLES, puzzleById, THEMES } from '../content';
import type { Puzzle } from '../content/types';
import { checkSquare, destsOf, uciToObj } from '../chess/util';
import { playSound, soundForMove } from '../board/sounds';
import { addActivity, getProgress, updateProgress, useProgress } from '../lib/store';
import { newCard, review, isDue } from '../lib/srs';
import { api, currentStatus, refreshStatus } from '../lib/api';
import { navigate } from '../lib/router';
import type { Badge, Shape } from '../board/Board';
import { RichText } from '../lib/text';
import { IconBack, IconBulb, IconFirst, IconLast, IconLeft, IconRight, IconRefresh } from '../components/Icons';

type Uci = { from: string; to: string; promotion?: string };
interface PZ {
  id: string;
  fen: string;
  pre?: Uci;
  solution: Uci[];
  rating: number;
  theme?: string;
  title?: string;
  hint?: string;
  explain?: string;
  source?: string;
  alts?: Record<number, string[]>;
  origin: 'builtin' | 'lichess' | 'mine';
  url?: string;
  /** lances alternativos aceitos no primeiro lance (UCI) */
  altUci?: string[];
}

const LICHESS_THEME: Record<string, string> = {
  garfo: 'fork',
  cravada: 'pin',
  espeto: 'skewer',
  descoberto: 'discoveredAttack',
  'xeque-duplo': 'doubleCheck',
  remocao: 'capturingDefender',
  desvio: 'deflection',
  sobrecarga: 'attraction',
  corredor: 'backRankMate',
  sufocado: 'smotheredMate',
  intermediario: 'zwischenzug',
  'padroes-mate': 'mateIn2',
  pendurada: 'hangingPiece',
  final: 'endgame',
};

function fromBuiltin(p: Puzzle): PZ {
  const c = new Chess(p.fen);
  let pre: Uci | undefined;
  if (p.pre) {
    const m = c.move(p.pre);
    pre = { from: m.from, to: m.to, promotion: m.promotion };
  }
  const solution: Uci[] = [];
  for (const s of p.moves.split(/\s+/)) {
    const m = c.move(s);
    solution.push({ from: m.from, to: m.to, promotion: m.promotion });
  }
  return {
    id: p.id,
    fen: p.fen,
    pre,
    solution,
    rating: p.rating ?? 1000,
    theme: p.theme,
    title: p.title,
    hint: p.hint,
    explain: p.explain,
    source: p.source,
    alts: p.alts,
    origin: 'builtin',
  };
}

interface ServerPuzzle {
  id: string;
  fen: string;
  moves: string;
  rating: number;
  themes?: string;
  pre?: boolean;
  url?: string;
  played?: string;
  alts?: string;
}
function fromServer(p: ServerPuzzle, origin: 'lichess' | 'mine'): PZ {
  const ms = p.moves.split(/\s+/).map(uciToObj);
  const hasPre = p.pre !== false && origin === 'lichess';
  return {
    id: (origin === 'mine' ? 'mine:' : 'li:') + p.id,
    fen: p.fen,
    pre: hasPre ? ms[0] : undefined,
    solution: hasPre ? ms.slice(1) : ms,
    rating: p.rating,
    origin,
    url: p.url,
    altUci: p.alts ? p.alts.split(/\s+/).filter(Boolean) : undefined,
    title: origin === 'mine' ? 'Da sua partida' : undefined,
    explain:
      origin === 'mine' && p.played
        ? `Na partida você jogou ${p.played}. O melhor lance era o da solução.`
        : undefined,
  };
}

/** Confere se todos os lances do puzzle são legais (bases externas podem ter erros). */
function playable(p: PZ): boolean {
  try {
    const c = new Chess(p.fen);
    if (p.pre) c.move(p.pre);
    for (const u of p.solution) c.move(u);
    return p.solution.length > 0;
  } catch {
    return false;
  }
}

const sameMove = (a: Uci, m: Move) => a.from === m.from && a.to === m.to && (a.promotion ?? '') === (m.promotion ?? '');

export default function Puzzles({ theme: themeParam, count, source }: { theme: string | null; count: number | null; source: string | null }) {
  const progress = useProgress((p) => p);
  const [theme, setTheme] = useState<string | null>(themeParam);
  const [pz, setPzRaw] = useState<PZ | null>(null);
  const [nonce, setNonce] = useState(0);
  const setPz = (z: PZ | null) => {
    setPzRaw(z);
    setNonce((n) => n + 1);
  };
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState({ done: 0, ok: 0, delta: 0 });
  const [serverCount, setServerCount] = useState(currentStatus()?.puzzles ?? 0);
  const reviewMode = source === 'revisao';
  const mineMode = source === 'meus';

  useEffect(() => {
    void refreshStatus().then((s) => setServerCount(s?.puzzles ?? 0));
  }, []);

  const pick = useCallback(async () => {
    setLoading(true);
    const p = getProgress();
    try {
      if (reviewMode) {
        const due = Object.values(p.cards)
          .filter((c) => c.id.startsWith('puz:') && isDue(c))
          .sort((a, b) => a.due - b.due);
        for (const c of due) {
          const id = c.id.slice(4);
          if (puzzleById.has(id)) return setPz(fromBuiltin(puzzleById.get(id)!));
          if (id.startsWith('li:')) {
            try {
              const sp = await api<ServerPuzzle>(`/puzzles/${encodeURIComponent(id.slice(3))}`);
              const z = fromServer(sp, 'lichess');
              if (playable(z)) return setPz(z);
            } catch {}
          }
        }
        return setPz(null);
      }
      if (mineMode) {
        try {
          for (let i = 0; i < 5; i++) {
            const z = fromServer(await api<ServerPuzzle>(`/mistakes/next`), 'mine');
            if (playable(z)) return setPz(z);
          }
          return setPz(null);
        } catch {
          return setPz(null);
        }
      }
      const s = currentStatus();
      if (s && s.puzzles > 0 && (!s.authRequired || s.authed)) {
        try {
          const lt = theme ? LICHESS_THEME[theme] : undefined;
          if (!theme || lt) {
            const q = new URLSearchParams({ rating: String(Math.round(p.puzzle.rating)) });
            if (lt) q.set('theme', lt);
            for (let i = 0; i < 5; i++) {
              const z = fromServer(await api<ServerPuzzle>(`/puzzles/next?${q}`), 'lichess');
              if (playable(z)) return setPz(z);
            }
          }
        } catch {}
      }
      // embutidos: não vistos primeiro, mais perto do seu rating
      const pool = PUZZLES.filter((x) => !theme || x.theme === theme);
      const unseen = pool.filter((x) => !p.seen[x.id]);
      const base = unseen.length ? unseen : [...pool].sort((a, b) => (p.seen[a.id] ?? 0) - (p.seen[b.id] ?? 0)).slice(0, 8);
      const r = p.puzzle.rating;
      const sorted = [...base].sort((a, b) => Math.abs((a.rating ?? 1000) - r) - Math.abs((b.rating ?? 1000) - r));
      const choice = sorted[Math.floor(Math.random() * Math.min(4, sorted.length))];
      setPz(choice ? fromBuiltin(choice) : null);
    } finally {
      setLoading(false);
    }
  }, [theme, reviewMode, mineMode]);

  useEffect(() => {
    void pick();
  }, [pick]);

  const finished = count !== null && session.done >= count;

  return (
    <div>
      <div>
        {pz && !finished ? (
          <PuzzleRun
            key={pz.id + ':' + nonce}
            pz={pz}
            onResult={(ok, delta) => setSession((s) => ({ done: s.done + 1, ok: s.ok + (ok ? 1 : 0), delta: s.delta + delta }))}
            onNext={() => void pick()}
            renderPanel={(panel) => (
              <PanelShell
                rating={progress.puzzle.rating}
                count={count}
                session={session}
                theme={theme}
                setTheme={reviewMode || mineMode ? null : setTheme}
                serverCount={serverCount}
                mode={reviewMode ? 'Revisão de erros' : mineMode ? 'Seus erros (Chess.com)' : null}
              >
                {panel}
              </PanelShell>
            )}
          />
        ) : (
          <div className="card" style={{ maxWidth: 640 }}>
            {loading ? (
              'Carregando…'
            ) : finished ? (
              <div className="lesson-complete">
                <div className="big">🏁</div>
                <h2>Aquecimento concluído!</h2>
                <p className="text-2">
                  {session.ok} de {session.done} corretos · rating {session.delta >= 0 ? '+' : ''}
                  {session.delta}
                </p>
                <div className="grid" style={{ gap: 8 }}>
                  <button className="btn btn-primary btn-block" onClick={() => navigate('/')}>
                    Voltar para Hoje
                  </button>
                  <button className="btn btn-block" onClick={() => navigate('/puzzles')}>
                    Continuar resolvendo
                  </button>
                </div>
              </div>
            ) : reviewMode ? (
              <div className="empty-state">
                Nenhum puzzle para revisar agora. <a href="#/puzzles">Resolver novos</a>
              </div>
            ) : mineMode ? (
              <div className="empty-state">
                Nenhum erro seu analisado ainda. Vá em <a href="#/perfil">Perfil</a>, importe suas partidas do Chess.com e clique em "Analisar
                meus erros".
              </div>
            ) : (
              <div className="empty-state">Nenhum puzzle encontrado para este tema.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function PanelShell(props: {
  rating: number;
  count: number | null;
  session: { done: number; ok: number; delta: number };
  theme: string | null;
  setTheme: ((t: string | null) => void) | null;
  serverCount: number;
  mode: string | null;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="panel-head">
        <div className="row">
          <button className="icon-btn" onClick={() => navigate('/taticas')}>
            <IconBack />
          </button>
          <div style={{ flex: 1 }}>
            <div className="bold" style={{ fontSize: '1.05rem' }}>
              {props.mode ?? 'Puzzles'}
            </div>
            <div className="tiny muted">
              {props.serverCount > 0 ? `${props.serverCount.toLocaleString('pt-BR')} puzzles do Lichess no servidor` : `${PUZZLES.length} puzzles embutidos`}
            </div>
          </div>
          <div className="center">
            <div className="bold" style={{ fontSize: '1.4rem' }}>
              {Math.round(props.rating)}
            </div>
            <div className="tiny muted">rating</div>
          </div>
        </div>
        {props.count !== null && (
          <div className="progress-bar" style={{ marginTop: 10 }}>
            <div style={{ width: `${(props.session.done / props.count) * 100}%` }} />
          </div>
        )}
        {props.setTheme && (
          <div className="chip-row scroll-mobile mt" style={{ marginTop: 10 }}>
            <button className={'chip' + (!props.theme ? ' on' : '')} onClick={() => props.setTheme!(null)}>
              Todos
            </button>
            {Object.entries(THEMES).map(([k, v]) => (
              <button key={k} className={'chip' + (props.theme === k ? ' on' : '')} onClick={() => props.setTheme!(k)}>
                {v}
              </button>
            ))}
          </div>
        )}
      </div>
      {props.children}
    </>
  );
}

function PuzzleRun({
  pz,
  onResult,
  onNext,
  renderPanel,
}: {
  pz: PZ;
  onResult: (ok: boolean, delta: number) => void;
  onNext: () => void;
  renderPanel: (panel: React.ReactNode) => React.ReactNode;
}) {
  const start = useMemo(() => new Chess(pz.fen), [pz]);
  const solverColor = pz.pre ? (start.turn() === 'w' ? 'b' : 'w') : start.turn();
  const [fen, setFen] = useState(pz.fen);
  const [last, setLast] = useState<[string, string] | null>(null);
  const [step, setStep] = useState(0); // índice na solução
  const [state, setState] = useState<'intro' | 'play' | 'wrong' | 'solved' | 'failed-solved'>('intro');
  const [failed, setFailed] = useState(false);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [hint, setHint] = useState(0);
  const [delta, setDelta] = useState<number | null>(null);
  // depois de terminar, dá para rever a solução lance a lance
  const [reviewAt, setReviewAt] = useState<number | null>(null);
  const line = useMemo(() => {
    const c = new Chess(pz.fen);
    const ms: Move[] = [];
    try {
      if (pz.pre) ms.push(c.move(pz.pre));
      for (const u of pz.solution) ms.push(c.move(u));
    } catch {
      /* linha incompleta: revê até onde der */
    }
    return ms;
  }, [pz]);
  const timers = useRef<number[]>([]);
  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // lance anterior do adversário (estilo Lichess/Chess.com)
  useEffect(() => {
    if (pz.pre) {
      later(550, () => {
        const c = new Chess(pz.fen);
        const m = c.move(pz.pre!);
        setFen(m.after);
        setLast([m.from, m.to]);
        playSound(soundForMove(m));
        setState('play');
      });
    } else setState('play');
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const applyRating = (ok: boolean) => {
    let d = 0;
    updateProgress((p) => {
      const ps = p.puzzle;
      const k = ps.count < 30 ? 40 : 24;
      const exp = 1 / (1 + Math.pow(10, (pz.rating - ps.rating) / 400));
      d = Math.round(k * ((ok ? 1 : 0) - exp));
      ps.rating = Math.max(100, ps.rating + d);
      ps.count += 1;
      if (ok) {
        ps.solved += 1;
        ps.streak += 1;
      } else ps.streak = 0;
      ps.best = Math.max(ps.best, ps.rating);
      ps.at = Date.now();
      ps.recent = [{ id: pz.id, ok, at: Date.now(), r: Math.round(ps.rating) }, ...ps.recent].slice(0, 100);
      p.seen[pz.id] = Date.now();
      const cid = `puz:${pz.id}`;
      if (!ok) p.cards[cid] = review(p.cards[cid] ?? newCard(cid), 1);
      else if (p.cards[cid]) p.cards[cid] = review(p.cards[cid], 4);
    });
    addActivity('puzzles', ok ? 6 : 2);
    setDelta(d);
    onResult(ok, d);
  };

  const onMove = (o: string, d: string, pr?: string) => {
    if (state !== 'play') return;
    const c = new Chess(fen);
    let m: Move;
    try {
      m = c.move({ from: o, to: d, promotion: pr });
    } catch {
      setFen(fen);
      return;
    }
    const exp = pz.solution[step];
    const isLastSolver = step >= pz.solution.length - 1;
    const altOk = pz.alts?.[step]?.some((a) => {
      try {
        return new Chess(fen).move(a).san === m.san;
      } catch {
        return false;
      }
    });
    const altUciOk = step === 0 && !!pz.altUci?.includes(m.from + m.to + (m.promotion ?? ''));
    const ok = sameMove(exp, m) || (isLastSolver && c.isCheckmate()) || !!altOk || altUciOk;
    if (ok) {
      setFen(m.after);
      setLast([m.from, m.to]);
      setBadges([{ square: m.to, kind: 'correct' }]);
      playSound(soundForMove(m));
      setHint(0);
      if (isLastSolver || (altOk && step + 1 >= pz.solution.length)) {
        later(150, () => playSound('correct'));
        setState(failed ? 'failed-solved' : 'solved');
        if (!failed) applyRating(true);
        return;
      }
      // resposta do adversário (segue a linha principal)
      const reply = pz.solution[step + 1];
      setState('wrong'); // trava o tabuleiro durante a resposta
      later(420, () => {
        const cc = new Chess(m.after);
        let base = cc;
        if (!sameMove(exp, m)) {
          // alternativa aceita: volta para a linha principal antes de responder
          base = new Chess(fen);
          base.move(exp);
        }
        try {
          const r = base.move(reply);
          setFen(r.after);
          setLast([r.from, r.to]);
          setBadges([]);
          playSound(soundForMove(r));
        } catch {}
        setStep(step + 2);
        setState('play');
      });
    } else {
      setFen(m.after);
      setLast([m.from, m.to]);
      setBadges([{ square: m.to, kind: 'incorrect' }]);
      playSound('incorrect');
      if (!failed) {
        setFailed(true);
        applyRating(false);
      }
      setState('wrong');
      const prev = fen;
      const prevLast = last;
      later(700, () => {
        setFen(prev);
        setLast(prevLast);
        setBadges([]);
        setState('play');
      });
    }
  };

  const showSolution = () => {
    if (!failed) {
      setFailed(true);
      applyRating(false);
    }
    setState('wrong');
    let cur = fen;
    pz.solution.slice(step).forEach((u, i) => {
      later(500 * (i + 1), () => {
        const c = new Chess(cur);
        const m = c.move(u);
        cur = m.after;
        setFen(m.after);
        setLast([m.from, m.to]);
        playSound(soundForMove(m));
        if (i === pz.solution.length - step - 1) setState('failed-solved');
      });
    });
  };

  const solvedNow = state === 'solved' || state === 'failed-solved';
  const rv = reviewAt ?? line.length;
  const goReview = (k: number) => {
    const v = Math.max(0, Math.min(line.length, k));
    if (v === rv) return;
    if (v === rv + 1 && line[rv]) playSound(soundForMove(line[rv]));
    setBadges([]);
    setReviewAt(v >= line.length ? null : v);
  };
  useEffect(() => {
    if (!solvedNow) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowLeft') goReview(rv - 1);
      else if (e.key === 'ArrowRight') goReview(rv + 1);
      else if (e.key === 'Home') goReview(0);
      else if (e.key === 'End') goReview(line.length);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  const shownFen = reviewAt !== null ? (reviewAt === 0 ? pz.fen : line[reviewAt - 1].after) : fen;
  const shownLast: [string, string] | null =
    reviewAt !== null ? (reviewAt === 0 ? null : [line[reviewAt - 1].from, line[reviewAt - 1].to]) : last;

  const chess = useMemo(() => new Chess(shownFen), [shownFen]);
  const exp = pz.solution[step];
  const shapes: Shape[] = [];
  if (state === 'play' && exp && hint >= 1) shapes.push({ orig: exp.from, brush: 'green' });
  if (state === 'play' && exp && hint >= 2) shapes.push({ orig: exp.from, dest: exp.to, brush: 'green' });
  const solved = state === 'solved' || state === 'failed-solved';
  const color = solverColor === 'w' ? 'Brancas' : 'Pretas';

  const panel = (
    <>
      <div className="panel-body">
        <div
          className="card"
          style={{
            background: state === 'solved' ? 'rgba(129,182,76,.18)' : failed ? 'rgba(250,65,45,.14)' : '#2e2c29',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span className={'turn-dot ' + solverColor} style={{ width: 22, height: 22 }} />
          <div style={{ flex: 1 }}>
            <div className="bold" style={{ fontSize: '1.1rem' }}>
              {state === 'solved'
                ? 'Correto!'
                : state === 'failed-solved'
                  ? 'Solução'
                  : failed
                    ? 'Incorreto — tente de novo'
                    : state === 'intro'
                      ? 'Observe o lance do adversário…'
                      : `${color} jogam`}
            </div>
            <div className="small muted">
              {pz.title ?? 'Encontre o melhor lance'} · dificuldade {pz.rating}
            </div>
          </div>
          {delta !== null && (
            <div className="bold" style={{ color: delta >= 0 ? 'var(--green-2)' : '#ff7769', fontSize: '1.1rem' }}>
              {delta >= 0 ? '+' : ''}
              {delta}
            </div>
          )}
        </div>
        {hint >= 1 && pz.hint && !solved && (
          <div className="card mt small" style={{ background: '#2e2c29' }}>
            <b>Dica:</b> <RichText text={pz.hint} />
          </div>
        )}
        {solved && pz.explain && (
          <div className="coach mt">
            <div className="bubble">
              <RichText text={pz.explain} />
            </div>
          </div>
        )}
        {solved && (pz.source || pz.url) && (
          <div className="small muted mt">
            {pz.source}
            {pz.url && (
              <a href={pz.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
                Ver partida
              </a>
            )}
          </div>
        )}
        {pz.origin === 'lichess' && <div className="tiny muted mt">Puzzle {pz.id.slice(3)} · base de puzzles do Lichess (CC0)</div>}
      </div>
      <div className="panel-foot" style={{ flexWrap: 'wrap' }}>
        {solved && line.length > 0 && (
          <div className="nav-controls" style={{ flex: '1 1 100%' }}>
            <button className="btn btn-small" onClick={() => goReview(0)} disabled={rv === 0} aria-label="Início" title="Início">
              <IconFirst width={18} height={18} />
            </button>
            <button className="btn btn-small" onClick={() => goReview(rv - 1)} disabled={rv === 0} aria-label="Voltar um lance" title="Voltar um lance (←)">
              <IconLeft width={18} height={18} />
            </button>
            <button
              className="btn btn-small"
              onClick={() => goReview(rv + 1)}
              disabled={rv >= line.length}
              aria-label="Avançar um lance"
              title="Avançar um lance (→)"
            >
              <IconRight width={18} height={18} />
            </button>
            <button className="btn btn-small" onClick={() => goReview(line.length)} disabled={rv >= line.length} aria-label="Fim" title="Fim">
              <IconLast width={18} height={18} />
            </button>
          </div>
        )}
        {!solved ? (
          <>
            <button className="btn btn-small" onClick={() => setHint(Math.min(2, hint + 1))} disabled={state !== 'play'}>
              <IconBulb width={18} height={18} /> Dica
            </button>
            <button className="btn btn-small" onClick={showSolution} disabled={state !== 'play'}>
              Solução
            </button>
            <span className="spacer" />
            <button className="btn btn-small btn-ghost" onClick={onNext}>
              Pular
            </button>
          </>
        ) : (
          <>
            <button
              className="btn btn-small"
              onClick={() => navigate(`/analise?fen=${encodeURIComponent(pz.pre ? new Chess(pz.fen).move(pz.pre).after : pz.fen)}`)}
            >
              Analisar
            </button>
            {failed && (
              <button
                className="btn btn-small"
                onClick={() => {
                  setReviewAt(null);
                  setFen(pz.pre ? new Chess(pz.fen).move(pz.pre).after : pz.fen);
                  setStep(0);
                  setState('play');
                  setBadges([]);
                }}
              >
                <IconRefresh width={18} height={18} />
              </button>
            )}
            <span className="spacer" />
            <button className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '1rem' }} onClick={onNext}>
              Próximo <IconRight width={18} height={18} />
            </button>
          </>
        )}
      </div>
    </>
  );

  return (
    <div className="study">
      <div>
        <BoardArea
          fen={shownFen}
          orientation={solverColor === 'w' ? 'white' : 'black'}
          movable={state === 'play' ? (solverColor === 'w' ? 'white' : 'black') : null}
          dests={state === 'play' ? destsOf(chess) : undefined}
          lastMove={shownLast}
          check={checkSquare(chess)}
          badges={badges}
          shapes={shapes}
          onMove={onMove}
        />
      </div>
      <div className="panel">{renderPanel(panel)}</div>
    </div>
  );
}
