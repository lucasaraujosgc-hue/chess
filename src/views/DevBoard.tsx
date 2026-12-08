import { useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { ChessBoard } from '../components/ChessBoard';
import { destsOf, checkSquare } from '../chess/util';
import { playSound, soundForMove } from '../board/sounds';
import type { Badge, Shape } from '../board/Board';

/** Página de teste do tabuleiro (#/dev/tabuleiro). */
export default function DevBoard() {
  const [chess] = useState(() => new Chess());
  const [fen, setFen] = useState(chess.fen());
  const [last, setLast] = useState<[string, string] | null>(null);
  const [orientation, setOrientation] = useState<'white' | 'black'>('white');
  const [badges, setBadges] = useState<Badge[]>([]);
  const dests = useMemo(() => destsOf(chess), [fen]);
  const shapes: Shape[] = [
    { orig: 'g1', dest: 'f3', brush: 'green' },
    { orig: 'e2', dest: 'e4' },
    { orig: 'd5', brush: 'red' },
  ];
  return (
    <div style={{ maxWidth: 560 }}>
      <ChessBoard
        fen={fen}
        orientation={orientation}
        movable={chess.turn() === 'w' ? 'white' : 'black'}
        dests={dests}
        lastMove={last}
        check={checkSquare(chess)}
        shapes={shapes}
        badges={badges}
        onMove={(o, d, p) => {
          const m = chess.move({ from: o, to: d, promotion: p });
          playSound(soundForMove(m));
          setFen(chess.fen());
          setLast([o, d]);
          setBadges([{ square: d, kind: 'correct' }]);
        }}
      />
      <div className="row mt">
        <button className="btn" onClick={() => setOrientation(orientation === 'white' ? 'black' : 'white')}>
          Virar
        </button>
        <button
          className="btn"
          onClick={() => {
            chess.load('8/P7/8/8/8/8/k6K/8 w - - 0 1');
            setFen(chess.fen());
          }}
        >
          Promoção
        </button>
      </div>
    </div>
  );
}
