import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Move } from 'chess.js';
import { BoardArea } from '../components/BoardArea';
import { MoveList } from '../components/MoveList';
import { gameById, lessonById } from '../content';
import { SCHOOL_NAMES, type MasterGame } from '../content/types';
import { checkSquare, destsOf, parseMoves, START_FEN } from '../chess/util';
import { playSound, soundForMove } from '../board/sounds';
import { addActivity, updateProgress, useProgress } from '../lib/store';
import { navigate } from '../lib/router';
import { inTrail } from '../lib/trail';
import { ContinueTrail } from '../components/Trail';
import type { Badge, Shape } from '../board/Board';
import { RichText, PieceIcon, parseShapes } from '../lib/text';
import { IconBack, IconFirst, IconLast, IconLeft, IconRight, IconPlay, IconBulb } from '../components/Icons';

export default function GameViewer({ id }: { id: string }) {
  const g = gameById.get(id);
  if (!g) return <div className="empty-state">Partida não encontrada.</div>;
  return <Viewer key={id} game={g} />;
}

function Viewer({ game }: { game: MasterGame }) {
  const moves = useMemo(() => {
    const c = new Chess();
    return parseMoves(game.moves).map((s) => c.move(s));
  }, [game]);
  const sans = moves.map((m) => m.san);
  const wasDone = useProgress((p) => !!p.lessons[`game:${game.id}`]?.done);
  const [ply, setPly] = useState(0);
  const [guessMode, setGuessMode] = useState(true);
  const [guessing, setGuessing] = useState(false);
  const [tries, setTries] = useState(0);
  const [hint, setHint] = useState(false);
  const [answered, setAnswered] = useState<Record<number, 'ok' | 'revealed'>>({});
  const [badges, setBadges] = useState<Badge[]>([]);
  const [wrongFen, setWrongFen] = useState<{ fen: string; last: [string, string] } | null>(null);
  const [auto, setAuto] = useState(false);
  const timers = useRef<number[]>([]);
  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const fen = wrongFen?.fen ?? (ply === 0 ? START_FEN : moves[ply - 1].after);
  const last = wrongFen?.last ?? (ply > 0 ? ([moves[ply - 1].from, moves[ply - 1].to] as [string, string]) : null);
  const chess = useMemo(() => new Chess(fen), [fen]);
  const note = game.notes[ply];
  const nextNote = game.notes[ply + 1];

  const goTo = (p: number, sound = true) => {
    const np = Math.max(0, Math.min(moves.length, p));
    setGuessing(false);
    setWrongFen(null);
    setBadges([]);
    setHint(false);
    if (sound && np === ply + 1 && moves[ply]) playSound(soundForMove(moves[ply]));
    setPly(np);
    if (np === moves.length && !wasDone) {
      updateProgress((pr) => {
        pr.lessons[`game:${game.id}`] = { done: true, at: Date.now() };
      });
      addActivity('lessons', 15 + Object.values(answered).filter((a) => a === 'ok').length * 3);
    }
  };

  const next = () => {
    if (ply >= moves.length) return;
    if (guessMode && nextNote?.guess && !answered[ply + 1] && !guessing) {
      setGuessing(true);
      setTries(0);
      setAuto(false);
      return;
    }
    goTo(ply + 1);
  };
  const prev = () => goTo(ply - 1, false);

  // reprodução automática até a próxima nota ou desafio
  useEffect(() => {
    if (!auto || guessing) return;
    if (ply >= moves.length) {
      setAuto(false);
      return;
    }
    const t = window.setTimeout(() => {
      if (guessMode && game.notes[ply + 1]?.guess && !answered[ply + 1]) {
        setGuessing(true);
        setTries(0);
        setAuto(false);
        return;
      }
      goTo(ply + 1);
      if (game.notes[ply + 1]?.say) setAuto(false);
    }, 900);
    return () => clearTimeout(t);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'Home') goTo(0, false);
      if (e.key === 'End') goTo(moves.length, false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const onMove = (o: string, d: string, pr?: string) => {
    if (!guessing) return;
    const expected = moves[ply];
    const c = new Chess(fen);
    let m: Move;
    try {
      m = c.move({ from: o, to: d, promotion: pr });
    } catch {
      return;
    }
    if (m.san === expected.san) {
      setBadges([{ square: m.to, kind: tries === 0 ? 'best' : 'correct' }]);
      playSound(soundForMove(m));
      later(120, () => playSound('correct'));
      setAnswered((a) => ({ ...a, [ply + 1]: 'ok' }));
      setGuessing(false);
      setWrongFen(null);
      setPly(ply + 1);
    } else {
      setWrongFen({ fen: m.after, last: [m.from, m.to] });
      setBadges([{ square: m.to, kind: 'incorrect' }]);
      playSound('incorrect');
      const t = tries + 1;
      setTries(t);
      if (t >= 2) setHint(true);
      later(700, () => {
        setWrongFen(null);
        setBadges([]);
        if (t >= 3) {
          setAnswered((a) => ({ ...a, [ply + 1]: 'revealed' }));
          setGuessing(false);
          playSound(soundForMove(expected));
          setPly(ply + 1);
        }
      });
    }
  };

  const reveal = () => {
    setAnswered((a) => ({ ...a, [ply + 1]: 'revealed' }));
    goTo(ply + 1);
  };

  const shapes: Shape[] = guessing
    ? hint
      ? [{ orig: moves[ply].from, brush: 'green' }]
      : []
    : wrongFen
      ? []
      : parseShapes(note?.shapes);
  const guessSide = ply % 2 === 0 ? 'w' : 'b';
  const marks: Record<number, string> = {};
  for (const [k, v] of Object.entries(answered)) marks[+k] = v === 'ok' ? '✓' : '·';
  const okCount = Object.values(answered).filter((a) => a === 'ok').length;
  const totalGuess = Object.values(game.notes).filter((n) => n.guess).length;

  return (
    <div className="study">
      <div>
        <BoardArea
          fen={fen}
          orientation={game.side === 'b' ? 'black' : 'white'}
          movable={guessing && !wrongFen ? (guessSide === 'w' ? 'white' : 'black') : null}
          dests={guessing ? destsOf(chess) : undefined}
          lastMove={last}
          check={checkSquare(chess)}
          shapes={shapes}
          badges={badges}
          onMove={onMove}
          top={
            <>
              <PieceIcon piece={game.side === 'b' ? 'wK' : 'bK'} size={22} /> {game.side === 'b' ? game.white : game.black}
            </>
          }
          bottom={
            <>
              <PieceIcon piece={game.side === 'b' ? 'bK' : 'wK'} size={22} /> {game.side === 'b' ? game.black : game.white}
            </>
          }
        />
      </div>
      <div className="panel">
        <div className="panel-head">
          <div className="row" style={{ alignItems: 'flex-start' }}>
            <button className="icon-btn" onClick={() => navigate('/partidas')}>
              <IconBack />
            </button>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="bold" style={{ fontSize: '1.05rem' }}>
                {game.title}
              </div>
              <div className="small text-2">
                {game.white} × {game.black}
              </div>
              <div className="tiny muted">
                {game.event}, {game.year} · {game.opening} · <b>{game.result}</b>
              </div>
            </div>
          </div>
          <div className="row mt" style={{ marginTop: 8, flexWrap: 'wrap', gap: 6 }}>
            <span className={'pill ' + game.school}>{SCHOOL_NAMES[game.school]}</span>
            <label className="row small" style={{ gap: 6, cursor: 'pointer' }}>
              <input type="checkbox" checked={guessMode} onChange={(e) => setGuessMode(e.target.checked)} /> Adivinhe o lance
            </label>
            {totalGuess > 0 && (
              <span className="small muted">
                {okCount}/{totalGuess} acertos
              </span>
            )}
          </div>
        </div>
        <div className="panel-body">
          <div className="coach">
            <div className="coach-avatar">
              <PieceIcon piece={game.side === 'b' ? 'bN' : 'wN'} size={38} />
            </div>
            <div className="bubble">
              {guessing ? (
                <>
                  <RichText text={nextNote?.prompt ?? 'Qual lance o mestre jogou aqui?'} />
                  {hint && nextNote?.hint && (
                    <p className="small" style={{ marginTop: 6 }}>
                      <b>Dica:</b> {nextNote.hint}
                    </p>
                  )}
                  <div className="your-turn" style={{ color: '#312e2b' }}>
                    <span className={'turn-dot ' + guessSide} /> {guessSide === 'w' ? 'Brancas' : 'Pretas'} jogam
                  </div>
                </>
              ) : note?.say ? (
                <RichText text={note.say} />
              ) : ply === 0 ? (
                <p>{game.summary}</p>
              ) : ply === moves.length ? (
                <p>
                  Fim da partida: <b>{game.result}</b>.
                </p>
              ) : (
                <p className="muted" style={{ color: '#777' }}>
                  Avance com → ou com o botão ▶.
                </p>
              )}
            </div>
          </div>
          {ply === moves.length && inTrail('game', game.id) && <ContinueTrail />}
          {ply === moves.length && game.lessons?.length ? (
            <div className="card mt small" style={{ background: '#2e2c29' }}>
              <b>Estude também:</b>{' '}
              {game.lessons.map((lid, i) => (
                <span key={lid}>
                  {i > 0 && ' · '}
                  <a href={`#/licao/${lid}`} style={{ textDecoration: 'underline' }}>
                    {lessonById.get(lid)?.title ?? lid}
                  </a>
                </span>
              ))}
            </div>
          ) : null}
          <div className="mt">
            {/* no modo "adivinhe", os lances futuros ficam escondidos */}
            <MoveList sans={guessMode ? sans.slice(0, ply) : sans} ply={ply} onSelect={(p) => goTo(p, false)} marks={marks} />
          </div>
        </div>
        <div className="panel-foot">
          {guessing ? (
            <>
              <button className="btn btn-small" onClick={() => setHint(true)}>
                <IconBulb width={18} height={18} /> Dica
              </button>
              <span className="spacer" />
              <button className="btn btn-small" onClick={reveal}>
                Mostrar lance
              </button>
            </>
          ) : (
            <div className="nav-controls" style={{ flex: 1 }}>
              <button className="btn btn-small" onClick={() => goTo(0, false)} aria-label="Início">
                <IconFirst width={18} height={18} />
              </button>
              <button className="btn btn-small" onClick={prev} aria-label="Voltar um lance">
                <IconLeft width={18} height={18} />
              </button>
              <button className={'btn btn-small' + (auto ? ' btn-primary' : '')} onClick={() => setAuto(!auto)} title="Reproduzir">
                <IconPlay width={18} height={18} />
              </button>
              <button className="btn btn-small btn-primary" style={{ fontSize: '0.9rem' }} onClick={next} aria-label="Avançar um lance">
                <IconRight width={18} height={18} />
              </button>
              <button className="btn btn-small" onClick={() => goTo(moves.length, false)} aria-label="Fim">
                <IconLast width={18} height={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
