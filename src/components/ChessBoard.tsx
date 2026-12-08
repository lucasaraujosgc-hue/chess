import { useEffect, useRef } from 'react';
import { Board, type Badge, type Brush, type Promo, type Shape, type BoardConfig } from '../board/Board';
import { unlockAudio } from '../board/sounds';
import { useSettings } from '../lib/store';
import '../board/board.css';

export interface ChessBoardProps {
  fen: string;
  orientation?: 'white' | 'black';
  movable?: 'white' | 'black' | 'both' | null;
  dests?: Map<string, string[]>;
  lastMove?: [string, string] | null;
  check?: string | null;
  shapes?: Shape[];
  badges?: Badge[];
  drawMode?: boolean;
  drawBrush?: Brush;
  animate?: boolean;
  onMove?: (orig: string, dest: string, promotion?: Promo) => void;
  onUserShapes?: (s: Shape[]) => void;
  className?: string;
}

const EMPTY_MAP = new Map<string, string[]>();
const EMPTY: never[] = [];

/** Envolve a classe Board (DOM puro, rápido) num componente React. */
export function ChessBoard(props: ChessBoardProps) {
  const host = useRef<HTMLDivElement>(null);
  const board = useRef<Board | null>(null);
  const cb = useRef(props);
  cb.current = props;
  const settings = useSettings();

  useEffect(() => {
    const b = new Board(host.current!, {
      onMove: (o, d, p) => cb.current.onMove?.(o, d, p),
      onUserShapes: (s) => cb.current.onUserShapes?.(s),
    });
    board.current = b;
    const unlock = () => unlockAudio();
    host.current!.addEventListener('pointerdown', unlock);
    return () => b.destroy();
  }, []);

  useEffect(() => {
    const b = board.current;
    if (!b) return;
    const c = b.config;
    const next: Partial<BoardConfig> = {};
    const orientation = props.orientation ?? 'white';
    const movable = props.movable ?? null;
    const dests = props.dests ?? EMPTY_MAP;
    const lastMove = props.lastMove ?? null;
    const shapes = props.shapes ?? EMPTY;
    const badges = props.badges ?? EMPTY;
    // sempre envia o FEN: o tabuleiro compara com o que está desenhado (desfaz lances recusados)
    next.fen = props.fen;
    if (c.orientation !== orientation) next.orientation = orientation;
    if (c.movable !== movable) next.movable = movable;
    if (c.dests !== dests) next.dests = dests;
    if (JSON.stringify(c.lastMove) !== JSON.stringify(lastMove)) next.lastMove = lastMove;
    if (c.check !== (props.check ?? null)) next.check = props.check ?? null;
    if (JSON.stringify(c.shapes) !== JSON.stringify(shapes)) next.shapes = shapes;
    if (JSON.stringify(c.badges) !== JSON.stringify(badges)) next.badges = badges;
    if (c.drawMode !== !!props.drawMode) next.drawMode = !!props.drawMode;
    if (props.drawBrush && c.drawBrush !== props.drawBrush) next.drawBrush = props.drawBrush;
    if (c.coordinates !== settings.coords) next.coordinates = settings.coords;
    const anim = props.animate === false ? 0 : settings.animation;
    if (c.animation !== anim) next.animation = anim;
    if (c.showDests !== settings.showDests) next.showDests = settings.showDests;
    if (c.autoQueen !== settings.autoQueen) next.autoQueen = settings.autoQueen;
    if (Object.keys(next).length) b.set(next, props.animate !== false);
  });

  return <div ref={host} className={'board-host ' + (props.className ?? '')} />;
}
