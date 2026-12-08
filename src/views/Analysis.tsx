import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Move } from 'chess.js';
import { BoardArea, evalToText, type EvalInfo } from '../components/BoardArea';
import { MoveList } from '../components/MoveList';
import { checkSquare, destsOf, parseMoves, START_FEN } from '../chess/util';
import { engine, pvToSan, type EngineLine } from '../chess/engine';
import { playSound, soundForMove } from '../board/sounds';
import { loadOpenings, openingForLine, translateOpening } from '../chess/openings';
import { addActivity } from '../lib/store';
import type { Shape } from '../board/Board';
import { FigMove } from '../lib/text';
import { IconCpu, IconFirst, IconLast, IconLeft, IconRight, IconUndo } from '../components/Icons';
import { showToast } from '../lib/toast';

const GOAL_TEXT: Record<string, string> = {
  mate: 'Objetivo: dar xeque-mate.',
  promote: 'Objetivo: promover um peão.',
  hold: 'Objetivo: segurar a posição por 25 lances.',
  win: 'Objetivo: vencer.',
};

export default function Analysis(props: { fen: string | null; pgn: string | null; play: 'w' | 'b' | null; goal: string | null; title: string | null }) {
  const init = useMemo(() => {
    let start = START_FEN;
    let ms: Move[] = [];
    try {
      if (props.fen) {
        new Chess(props.fen);
        start = props.fen;
      }
      if (props.pgn) {
        const c = new Chess(start);
        const txt = props.pgn;
        if (/\[|\d+\./.test(txt) && txt.includes('[')) {
          c.loadPgn(txt);
          const h = c.history({ verbose: true }) as Move[];
          const c2 = new Chess(h.length ? h[0].before : start);
          start = c2.fen();
          ms = h;
        } else {
          for (const s of parseMoves(txt)) ms.push(c.move(s));
        }
      }
    } catch {}
    return { start, ms };
  }, [props.fen, props.pgn]);

  const [startFen, setStartFen] = useState(init.start);
  const [moves, setMoves] = useState<Move[]>(init.ms);
  const [cursor, setCursor] = useState(init.ms.length);
  const [engineOn, setEngineOn] = useState(!props.play);
  const [lines, setLines] = useState<EngineLine[]>([]);
  const [playColor, setPlayColor] = useState<'w' | 'b' | null>(props.play);
  const [level, setLevel] = useState(20);
  const [result, setResult] = useState<string | null>(null);
  const [opening, setOpening] = useState<string | null>(null);
  const [text, setText] = useState('');
  const initialQueens = useRef(0);

  const fen = cursor === 0 ? startFen : moves[cursor - 1].after;
  const chess = useMemo(() => new Chess(fen), [fen]);
  const turn = chess.turn();
  const thinking = useRef(false);
  // geração da posição: muda a cada lance, volta ou navegação; respostas atrasadas do motor são descartadas
  const gen = useRef(0);
  const [, force] = useState(0);
  useEffect(() => {
    gen.current++;
  }, [cursor, moves]);

  useEffect(() => {
    const c = new Chess(startFen);
    initialQueens.current = c
      .board()
      .flat()
      .filter((p) => p && p.type === 'q').length;
  }, [startFen]);

  // análise contínua
  useEffect(() => {
    if (!engineOn || playColor) {
      setLines([]);
      return;
    }
    setLines([]);
    if (chess.isGameOver()) return;
    void engine.analyze(fen, (ls) => setLines(ls.slice()), 18, 3);
    return () => engine.stop();
  }, [fen, engineOn, playColor]); // eslint-disable-line react-hooks/exhaustive-deps

  // nome da abertura
  useEffect(() => {
    void loadOpenings().then(() => {
      const fens = [startFen, ...moves.slice(0, cursor).map((m) => m.after)];
      const o = openingForLine(fens);
      setOpening(o ? `${o.eco} · ${translateOpening(o.name)}` : null);
    });
  }, [cursor, moves, startFen]);

  const push = (m: Move) => {
    const base = moves.slice(0, cursor);
    if (moves[cursor] && moves[cursor].san === m.san && moves[cursor].before === m.before) {
      setCursor(cursor + 1);
    } else {
      setMoves([...base, m]);
      setCursor(base.length + 1);
    }
    playSound(soundForMove(m));
  };

  const checkGoal = (c: Chess, m: Move, byUser: boolean, nMoves: number) => {
    if (!props.goal || !playColor) return;
    if (c.isCheckmate()) {
      const userMated = !byUser;
      if (userMated) setResult('Você levou mate. Tente de novo!');
      else if (props.goal === 'mate' || props.goal === 'win') finish('Xeque-mate! Objetivo cumprido. 🏆');
      else setResult('Xeque-mate!');
      return;
    }
    if (c.isDraw()) {
      if (props.goal === 'hold') finish('Empate garantido! Objetivo cumprido. 🏆');
      else setResult(c.isStalemate() ? 'Afogamento: empate! Cuidado com isso.' : 'Empate.');
      return;
    }
    if (byUser && props.goal === 'promote' && m.flags.includes('p')) finish('Peão promovido! Objetivo cumprido. 🏆');
    if (props.goal === 'hold') {
      const queens = c.board().flat().filter((p) => p && p.type === 'q').length;
      if (queens > initialQueens.current) setResult('O adversário promoveu. Tente de novo!');
      else if (nMoves >= 50) finish('Você segurou 25 lances! Objetivo cumprido. 🏆');
    }
  };
  const finish = (msg: string) => {
    setResult(msg);
    playSound('end');
    addActivity('drills', 10);
    showToast(msg);
  };

  // o computador joga
  useEffect(() => {
    if (!playColor || result || chess.isGameOver() || turn === playColor || thinking.current) return;
    if (cursor !== moves.length) return;
    thinking.current = true;
    const g = gen.current;
    const t = window.setTimeout(async () => {
      const best = await engine.bestMove(fen, { movetime: 650, skill: level });
      thinking.current = false;
      if (g !== gen.current) {
        force((x) => x + 1);
        return;
      }
      if (!best) return;
      const c = new Chess(fen);
      try {
        const m = c.move({ from: best.slice(0, 2), to: best.slice(2, 4), promotion: best[4] });
        push(m);
        checkGoal(c, m, false, moves.length + 1);
      } catch {}
    }, 250);
    return () => {
      clearTimeout(t);
      thinking.current = false;
    };
  }); // eslint-disable-line react-hooks/exhaustive-deps

  const onMove = (o: string, d: string, pr?: string) => {
    const c = new Chess(fen);
    let m: Move;
    try {
      m = c.move({ from: o, to: d, promotion: pr });
    } catch {
      return;
    }
    // jogando contra o computador a partir de um lance anterior = voltar a jogada
    if (playColor && cursor < moves.length) setResult(null);
    push(m);
    if (playColor) checkGoal(c, m, true, cursor + 1);
  };

  /** Volta a jogada: desfaz o seu último lance (e a resposta do computador). */
  const undo = () => {
    const turnAtIdx = (n: number) => new Chess(n === 0 ? startFen : moves[n - 1].after).turn();
    let n = Math.min(cursor, moves.length) - 1;
    while (n > 0 && turnAtIdx(n) !== playColor) n--;
    n = Math.max(0, n);
    setMoves(moves.slice(0, n));
    setCursor(n);
    setResult(null);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'TEXTAREA' || (e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') setCursor((c) => Math.max(0, c - 1));
      if (e.key === 'ArrowRight') setCursor((c) => Math.min(moves.length, c + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moves.length]);

  const best = lines[0];
  const evaluation: EvalInfo | null = best ? { cp: best.cp, mate: best.mate } : null;
  const shapes: Shape[] = best?.pv[0] ? [{ orig: best.pv[0].slice(0, 2), dest: best.pv[0].slice(2, 4), brush: 'blue' }] : [];
  const canMove = !playColor || (turn === playColor && (cursor < moves.length || !result));

  const load = () => {
    const t = text.trim();
    if (!t) return;
    try {
      if (t.split('/').length === 8 && !t.includes('.')) {
        new Chess(t);
        setStartFen(t);
        setMoves([]);
        setCursor(0);
      } else {
        const c = new Chess();
        if (t.includes('[')) c.loadPgn(t);
        else for (const s of parseMoves(t)) c.move(s);
        const h = c.history({ verbose: true }) as Move[];
        setStartFen(h.length ? h[0].before : START_FEN);
        setMoves(h);
        setCursor(h.length);
      }
      setText('');
      setResult(null);
    } catch {
      showToast('Não consegui ler esse FEN/PGN.');
    }
  };

  const pgnOut = () => {
    const c = new Chess(startFen);
    moves.forEach((m) => c.move(m.san));
    return c.pgn();
  };

  return (
    <div className="study">
      <div>
        <BoardArea
          fen={fen}
          orientation={playColor === 'b' ? 'black' : 'white'}
          movable={canMove ? (turn === 'w' ? 'white' : 'black') : null}
          dests={canMove ? destsOf(chess) : undefined}
          lastMove={cursor > 0 ? [moves[cursor - 1].from, moves[cursor - 1].to] : null}
          check={checkSquare(chess)}
          shapes={engineOn && !playColor ? shapes : []}
          evaluation={engineOn && !playColor ? evaluation : undefined}
          onMove={onMove}
        />
        {opening && <div className="opening-name">{opening}</div>}
      </div>
      <div className="panel">
        <div className="panel-head">
          <div className="row">
            <div style={{ flex: 1 }}>
              <div className="bold" style={{ fontSize: '1.05rem' }}>
                {props.title ?? (playColor ? 'Jogar contra o computador' : 'Análise')}
              </div>
              {props.goal && <div className="small text-2">{GOAL_TEXT[props.goal] ?? ''}</div>}
            </div>
            {!playColor && (
              <button className={'icon-btn' + (engineOn ? ' on' : '')} onClick={() => setEngineOn(!engineOn)} title="Stockfish">
                <IconCpu />
              </button>
            )}
          </div>
          {result && (
            <div className="card mt" style={{ background: result.includes('🏆') ? 'rgba(129,182,76,.18)' : 'rgba(250,65,45,.14)' }}>
              <b>{result}</b>
            </div>
          )}
        </div>
        <div className="panel-body">
          {engineOn && !playColor && (
            <div className="mb">
              {!engine.available && <div className="small muted">O Stockfish não está disponível neste navegador.</div>}
              {lines.map((l, i) => (
                <div key={i} className="row small" style={{ padding: '4px 0', borderBottom: '1px solid #34322f', alignItems: 'flex-start' }}>
                  <span className="bold" style={{ minWidth: 52, color: (l.mate ?? l.cp ?? 0) >= 0 ? '#fff' : '#c3c2c1' }}>
                    {evalToText(l)}
                  </span>
                  <span style={{ flex: 1 }}>
                    {pvToSan(fen, l.pv, 8).map((s, k) => (
                      <span key={k}>
                        <FigMove san={s} />{' '}
                      </span>
                    ))}
                  </span>
                  <span className="tiny muted">p{l.depth}</span>
                </div>
              ))}
              {!lines.length && !chess.isGameOver() && engine.available && <div className="small muted">Stockfish pensando…</div>}
            </div>
          )}
          <MoveList
            sans={moves.map((m) => m.san)}
            ply={cursor}
            onSelect={setCursor}
            startBlack={new Chess(startFen).turn() === 'b'}
            startNumber={+(startFen.split(' ')[5] ?? 1)}
          />
          {!props.play && (
            <details className="box mt">
              <summary>Jogar contra o computador daqui</summary>
              <div className="row mt row-wrap">
                <label className="small">
                  Força (0–20):{' '}
                  <input type="number" min={0} max={20} value={level} onChange={(e) => setLevel(+e.target.value)} style={{ width: 70 }} />
                </label>
                <button className="btn btn-small" onClick={() => setPlayColor('w')}>
                  Jogar de brancas
                </button>
                <button className="btn btn-small" onClick={() => setPlayColor('b')}>
                  Jogar de pretas
                </button>
                {playColor && (
                  <button className="btn btn-small btn-ghost" onClick={() => setPlayColor(null)}>
                    Parar
                  </button>
                )}
              </div>
            </details>
          )}
          <details className="box mt">
            <summary>Importar / exportar</summary>
            <textarea
              className="mt"
              placeholder="Cole um FEN ou PGN (por exemplo, de uma partida sua do Chess.com)"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="row mt row-wrap">
              <button className="btn btn-small" onClick={load}>
                Carregar
              </button>
              <button
                className="btn btn-small"
                onClick={() => {
                  void navigator.clipboard?.writeText(fen);
                  showToast('FEN copiado');
                }}
              >
                Copiar FEN
              </button>
              <button
                className="btn btn-small"
                onClick={() => {
                  void navigator.clipboard?.writeText(pgnOut());
                  showToast('PGN copiado');
                }}
              >
                Copiar PGN
              </button>
              <button
                className="btn btn-small btn-ghost"
                onClick={() => {
                  setStartFen(START_FEN);
                  setMoves([]);
                  setCursor(0);
                  setResult(null);
                }}
              >
                Nova posição
              </button>
            </div>
          </details>
        </div>
        <div className="panel-foot" style={{ flexWrap: 'wrap' }}>
          {playColor && (
            <div className="row" style={{ flex: '1 1 100%', gap: 8 }}>
              <button className="btn btn-small" style={{ flex: 1 }} onClick={undo} disabled={moves.length === 0} title="Desfaz o seu último lance">
                <IconUndo width={18} height={18} /> Voltar a jogada
              </button>
              <button
                className="btn btn-small"
                onClick={() => {
                  setMoves([]);
                  setCursor(0);
                  setResult(null);
                }}
              >
                Recomeçar
              </button>
            </div>
          )}
          <div className="nav-controls" style={{ flex: 1 }}>
            <button className="btn btn-small" onClick={() => setCursor(0)}>
              <IconFirst width={18} height={18} />
            </button>
            <button className="btn btn-small" onClick={() => setCursor(Math.max(0, cursor - 1))}>
              <IconLeft width={18} height={18} />
            </button>
            <button className="btn btn-small" onClick={() => setCursor(Math.min(moves.length, cursor + 1))}>
              <IconRight width={18} height={18} />
            </button>
            <button className="btn btn-small" onClick={() => setCursor(moves.length)}>
              <IconLast width={18} height={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
