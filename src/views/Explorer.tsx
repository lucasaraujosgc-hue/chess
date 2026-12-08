import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { BoardArea } from '../components/BoardArea';
import { checkSquare, destsOf, parseMoves } from '../chess/util';
import { loadOpenings, continuations, openingForLine, translateOpening } from '../chess/openings';
import { playSound, soundForMove } from '../board/sounds';
import { FigMove } from '../lib/text';
import { LESSONS } from '../content';
import { navigate } from '../lib/router';
import { IconFirst, IconLeft, IconRight, IconBack } from '../components/Icons';

/** Explorador de aberturas: jogue lances e veja os nomes (base aberta do Lichess). */
export default function Explorer({ moves: initial }: { moves: string }) {
  const [moves, setMoves] = useState<string[]>(() => {
    try {
      const sans = parseMoves(initial);
      const c = new Chess();
      sans.forEach((s) => c.move(s));
      return c.history();
    } catch {
      return [];
    }
  });
  const [cursor, setCursor] = useState(moves.length);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void loadOpenings().then(() => setReady(true));
  }, []);

  const { chess, fens, last } = useMemo(() => {
    const c = new Chess();
    const fs = [c.fen()];
    let lm: [string, string] | null = null;
    for (const s of moves.slice(0, cursor)) {
      const m = c.move(s);
      fs.push(c.fen());
      lm = [m.from, m.to];
    }
    return { chess: c, fens: fs, last: lm };
  }, [moves, cursor]);

  const current = moves.slice(0, cursor);
  const name = ready ? openingForLine(fens) : null;
  const conts = ready ? continuations(current) : [];
  const relatedLessons = LESSONS.filter((l) =>
    (l.lines ?? []).some((ln) => {
      const lm = parseMoves(ln.moves);
      return current.length > 0 && current.every((m, i) => lm[i] === m);
    }),
  ).slice(0, 4);

  const play = (san: string) => {
    const c = new Chess(chess.fen());
    const m = c.move(san);
    playSound(soundForMove(m));
    setMoves([...current, m.san]);
    setCursor(current.length + 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') setCursor((c) => Math.max(0, c - 1));
      if (e.key === 'ArrowRight') setCursor((c) => Math.min(moves.length, c + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moves.length]);

  return (
    <div className="study">
      <div>
        <BoardArea
          fen={chess.fen()}
          movable={chess.turn() === 'w' ? 'white' : 'black'}
          dests={destsOf(chess)}
          lastMove={last}
          check={checkSquare(chess)}
          onMove={(o, d, pr) => {
            const c = new Chess(chess.fen());
            try {
              const m = c.move({ from: o, to: d, promotion: pr });
              play(m.san);
            } catch {}
          }}
        />
      </div>
      <div className="panel">
        <div className="panel-head">
          <div className="row">
            <button className="icon-btn" onClick={() => navigate('/aberturas')}>
              <IconBack />
            </button>
            <div className="bold" style={{ fontSize: '1.05rem' }}>
              Explorador de aberturas
            </div>
          </div>
          <div className="mt" style={{ minHeight: 44 }}>
            {name ? (
              <>
                <div className="bold">
                  <span className="pill" style={{ marginRight: 6 }}>
                    {name.eco}
                  </span>
                  {translateOpening(name.name)}
                </div>
                <div className="tiny muted">{name.name}</div>
              </>
            ) : (
              <div className="muted small">{cursor === 0 ? 'Posição inicial — escolha um lance.' : 'Posição sem nome catalogado.'}</div>
            )}
          </div>
        </div>
        <div className="panel-body">
          <div className="small" style={{ lineHeight: 1.9 }}>
            {moves.map((m, i) => (
              <span key={i}>
                {i % 2 === 0 && <span className="muted">{i / 2 + 1}. </span>}
                <span
                  onClick={() => setCursor(i + 1)}
                  style={{
                    cursor: 'pointer',
                    padding: '1px 4px',
                    borderRadius: 3,
                    background: i + 1 === cursor ? 'rgba(255,255,255,.16)' : undefined,
                    opacity: i < cursor ? 1 : 0.5,
                  }}
                >
                  <FigMove san={m} />
                </span>{' '}
              </span>
            ))}
          </div>
          {relatedLessons.length > 0 && (
            <div className="card mt" style={{ background: '#2e2c29' }}>
              <div className="small bold">Lições com esta linha:</div>
              {relatedLessons.map((l) => (
                <div key={l.id}>
                  <a className="small" href={`#/licao/${l.id}`} style={{ textDecoration: 'underline' }}>
                    {l.title}
                  </a>
                </div>
              ))}
            </div>
          )}
          <div className="section-title" style={{ marginTop: 14 }}>
            Continuações com nome
          </div>
          {!ready && <div className="muted small">Carregando base de aberturas…</div>}
          {conts.slice(0, 30).map((c) => (
            <div
              key={c.san}
              className="row"
              style={{ padding: '7px 4px', borderBottom: '1px solid #34322f', cursor: 'pointer', alignItems: 'flex-start' }}
              onClick={() => play(c.san)}
            >
              <span style={{ minWidth: 56 }} className="bold">
                <FigMove san={c.san} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="small">{translateOpening(c.entry.name)}</div>
                <div className="tiny muted">
                  {c.entry.eco} · {c.count} variante(s)
                </div>
              </div>
            </div>
          ))}
          {ready && !conts.length && cursor > 0 && <div className="muted small">Fim das linhas catalogadas: daqui em diante é meio-jogo!</div>}
        </div>
        <div className="panel-foot">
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
            <button
              className="btn btn-small"
              onClick={() => navigate(`/analise?pgn=${encodeURIComponent(current.join(' '))}`)}
              title="Abrir no tabuleiro de análise"
            >
              Analisar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
