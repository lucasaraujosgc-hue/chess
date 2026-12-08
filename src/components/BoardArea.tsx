import { useEffect, useState, type ReactNode } from 'react';
import { ChessBoard, type ChessBoardProps } from './ChessBoard';
import { IconFlip, IconPencil } from './Icons';
import type { Brush } from '../board/Board';
import { ARROW_COLORS } from '../board/Board';

export interface EvalInfo {
  cp?: number;
  mate?: number;
}

interface Props extends ChessBoardProps {
  evaluation?: EvalInfo | null;
  toolbarExtra?: ReactNode;
  top?: ReactNode;
  bottom?: ReactNode;
  /** se definido, o tabuleiro gira junto com a orientação pedida */
  allowFlip?: boolean;
}

/** Tabuleiro + barra de ferramentas (virar, lápis para desenhar no celular) + barra de avaliação. */
export function BoardArea({ evaluation, toolbarExtra, top, bottom, allowFlip = true, ...board }: Props) {
  const [flipped, setFlipped] = useState(false);
  const [drawMode, setDrawMode] = useState(false);
  const [brush, setBrush] = useState<Brush>('green');
  const base = board.orientation ?? 'white';
  const orientation = flipped ? (base === 'white' ? 'black' : 'white') : base;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return;
      if (e.key === 'f' && allowFlip) setFlipped((f) => !f);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [allowFlip]);

  return (
    <div className="study-board">
      {top && <div className="player-bar">{top}</div>}
      <div className="board-row">
        {evaluation !== undefined && <EvalBar info={evaluation} orientation={orientation} />}
        <ChessBoard {...board} orientation={orientation} drawMode={drawMode} drawBrush={brush} />
      </div>
      {bottom && <div className="player-bar">{bottom}</div>}
      <div className="board-toolbar">
        {allowFlip && (
          <button className="icon-btn" title="Virar tabuleiro (F)" onClick={() => setFlipped(!flipped)}>
            <IconFlip />
          </button>
        )}
        <button
          className={'icon-btn' + (drawMode ? ' on' : '')}
          title="Desenhar setas e marcar casas (no computador use o botão direito)"
          onClick={() => setDrawMode(!drawMode)}
        >
          <IconPencil />
        </button>
        {drawMode && (
          <div className="row" style={{ gap: 6, marginLeft: 4 }}>
            {(['green', 'orange', 'red', 'blue', 'yellow'] as Brush[]).map((b) => (
              <span
                key={b}
                className={'color-swatch' + (brush === b ? ' on' : '')}
                style={{ background: ARROW_COLORS[b] }}
                onClick={() => setBrush(b)}
              />
            ))}
          </div>
        )}
        <div className="spacer" />
        {toolbarExtra}
      </div>
    </div>
  );
}

export function evalToText(info: EvalInfo | null | undefined) {
  if (!info) return '';
  if (info.mate !== undefined) return (info.mate > 0 ? '' : '-') + 'M' + Math.abs(info.mate);
  const v = (info.cp ?? 0) / 100;
  return (v > 0 ? '+' : '') + v.toFixed(1);
}

function EvalBar({ info, orientation }: { info: EvalInfo | null; orientation: 'white' | 'black' }) {
  // porcentagem de "brancas" (0..100) a partir da avaliação
  let pct = 50;
  if (info?.mate !== undefined) pct = info.mate > 0 ? 100 : 0;
  else if (info?.cp !== undefined) pct = 50 + 50 * (2 / (1 + Math.exp(-0.004 * info.cp)) - 1);
  pct = Math.max(3, Math.min(97, pct));
  const whiteBetter = info ? (info.mate !== undefined ? info.mate > 0 : (info.cp ?? 0) >= 0) : true;
  const white = orientation === 'white';
  const topColor = white ? '#403d39' : '#ffffff';
  const bottomColor = white ? '#ffffff' : '#403d39';
  const topH = white ? 100 - pct : pct;
  // o número aparece no lado de quem está melhor
  const textAtBottom = white ? whiteBetter : !whiteBetter;
  return (
    <div className="eval-bar">
      <div className="eval-black" style={{ height: `${topH}%`, background: topColor }} />
      <div className="eval-white" style={{ background: bottomColor }} />
      {info && (
        <div className={'eval-text ' + (textAtBottom ? 'bottom' : 'top')} style={{ color: textAtBottom ? (white ? '#403d39' : '#fff') : white ? '#fff' : '#403d39' }}>
          {evalToText(info).replace('+', '')}
        </div>
      )}
    </div>
  );
}
