// Ilustrações da trilha: cenas em SVG feitas com as próprias peças do app.
import { useId } from 'react';
import type { School } from '../content/types';
import wK from '../board/pieces/wK.svg';
import wQ from '../board/pieces/wQ.svg';
import wR from '../board/pieces/wR.svg';
import wB from '../board/pieces/wB.svg';
import wN from '../board/pieces/wN.svg';
import wP from '../board/pieces/wP.svg';
import bK from '../board/pieces/bK.svg';
import bQ from '../board/pieces/bQ.svg';
import bR from '../board/pieces/bR.svg';
import bB from '../board/pieces/bB.svg';
import bN from '../board/pieces/bN.svg';
import bP from '../board/pieces/bP.svg';

export const PIECE_URL: Record<string, string> = { wK, wQ, wR, wB, wN, wP, bK, bQ, bR, bB, bN, bP };

const LIGHT = '#e7caa8';
const DARK = '#cda572';
export const SCHOOL_COLOR: Record<School, string> = {
  fundamentos: '#81b64c',
  classica: '#c9a063',
  hipermoderna: '#5db3c9',
  sovietica: '#e0594c',
};
export const SCHOOL_SHADOW: Record<School, string> = {
  fundamentos: '#45753c',
  classica: '#8a6a3a',
  hipermoderna: '#2f7487',
  sovietica: '#963229',
};
/** Peça-símbolo de cada escola (medalhas e nós de introdução). */
export const SCHOOL_PIECE: Record<School, string> = {
  fundamentos: 'wK',
  classica: 'wP',
  hipermoderna: 'wB',
  sovietica: 'wN',
};

const uid = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '');

/** Pedaço de tabuleiro com as cores reais das casas. file0/rank0 = casa do canto superior esquerdo. */
function BoardPart({
  x,
  y,
  sq,
  cols,
  rows,
  file0,
  rank0,
  clip,
}: {
  x: number;
  y: number;
  sq: number;
  cols: number;
  rows: number;
  file0: number;
  rank0: number;
  clip: string;
}) {
  const cells = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const dark = (file0 + c + (rank0 - r)) % 2 === 0;
      cells.push(<rect key={`${r}-${c}`} x={x + c * sq} y={y + r * sq} width={sq} height={sq} fill={dark ? DARK : LIGHT} />);
    }
  return (
    <>
      <rect x={x + 2} y={y + 4} width={cols * sq} height={rows * sq} rx={8} fill="rgba(0,0,0,.28)" />
      <clipPath id={clip}>
        <rect x={x} y={y} width={cols * sq} height={rows * sq} rx={8} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>{cells}</g>
    </>
  );
}

function Pc({ p, x, y, s }: { p: string; x: number; y: number; s: number }) {
  return <image href={PIECE_URL[p]} x={x} y={y} width={s} height={s} />;
}

function Arrow({ x1, y1, x2, y2, color, w = 4 }: { x1: number; y1: number; x2: number; y2: number; color: string; w?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hl = w * 3.2;
  const bx = x2 - Math.cos(a) * hl;
  const by = y2 - Math.sin(a) * hl;
  const px = Math.cos(a + Math.PI / 2) * w * 1.7;
  const py = Math.sin(a + Math.PI / 2) * w * 1.7;
  return (
    <g opacity={0.92}>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`} fill={color} />
    </g>
  );
}

type SceneProps = { className?: string };

/** Fundamentos: o checklist antes de cada lance e o mate básico com a Dama. */
export function FundamentosScene({ className }: SceneProps) {
  const id = uid(useId());
  const sq = 26;
  const X = 6;
  const Y = 22;
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      <BoardPart x={X} y={Y} sq={sq} cols={4} rows={3} file0={3} rank0={7} clip={`b${id}`} />
      <rect x={X + sq} y={Y} width={sq} height={sq} fill="rgba(250,65,45,.55)" />
      <Pc p="bK" x={X + sq} y={Y} s={sq} />
      <Pc p="wQ" x={X + sq} y={Y + sq} s={sq} />
      <Pc p="wK" x={X + sq} y={Y + 2 * sq} s={sq} />
      <g transform="rotate(7 128 50)">
        <rect x={104} y={12} width={50} height={70} rx={7} fill="rgba(0,0,0,.25)" transform="translate(2 3)" />
        <rect x={104} y={12} width={50} height={70} rx={7} fill="#fbf7f0" />
        <rect x={112} y={20} width={34} height={5} rx={2.5} fill="#c8bfb2" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${i * 17})`}>
            <circle cx={116} cy={38} r={5.5} fill="#81b64c" />
            <path d="M113.4 38.2l1.9 1.9 3.4-3.6" stroke="#fff" strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <rect x={125} y={35.5} width={22 - i * 4} height={5} rx={2.5} fill="#9e968a" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Escola Clássica: a coluna grega e o centro de peões e4/d4 com os cavalos atrás. */
export function ClassicaScene({ className }: SceneProps) {
  const id = uid(useId());
  const sq = 28;
  const X = 46;
  const Y = 26;
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      <g>
        <rect x={4} y={14} width={38} height={7} rx={2} fill="#efe6d6" />
        <rect x={7} y={21} width={32} height={8} rx={2} fill="#e2d4bc" />
        <circle cx={9} cy={25} r={4.5} fill="#efe6d6" stroke="#cdbb9c" strokeWidth={1.2} />
        <circle cx={37} cy={25} r={4.5} fill="#efe6d6" stroke="#cdbb9c" strokeWidth={1.2} />
        <rect x={11} y={29} width={24} height={72} fill="#efe6d6" />
        {[15, 20, 25, 30].map((fx) => (
          <line key={fx} x1={fx + 0.5} y1={31} x2={fx + 0.5} y2={99} stroke="#d3c3a7" strokeWidth={1.6} />
        ))}
        <rect x={7} y={101} width={32} height={6} rx={1.5} fill="#e2d4bc" />
        <rect x={3} y={107} width={40} height={7} rx={2} fill="#efe6d6" />
      </g>
      <BoardPart x={X} y={Y} sq={sq} cols={4} rows={3} file0={2} rank0={4} clip={`b${id}`} />
      <rect x={X + sq} y={Y} width={sq * 2} height={sq} fill="rgba(129,182,76,.5)" />
      <Pc p="wP" x={X + sq} y={Y + sq} s={sq} />
      <Pc p="wP" x={X + 2 * sq} y={Y + sq} s={sq} />
      <Pc p="wN" x={X} y={Y + 2 * sq} s={sq} />
      <Pc p="wN" x={X + 3 * sq} y={Y + 2 * sq} s={sq} />
    </svg>
  );
}

/** Escola Hipermoderna: o bispo em fianqueto controlando o centro à distância. */
export function HipermodernaScene({ className }: SceneProps) {
  const id = uid(useId());
  const sq = 21;
  const X = 34;
  const Y = 6;
  const c = (col: number) => X + col * sq;
  const r = (row: number) => Y + row * sq;
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      <BoardPart x={X} y={Y} sq={sq} cols={5} rows={5} file0={3} rank0={4} clip={`b${id}`} />
      <circle cx={c(0) + sq / 2} cy={r(0) + sq / 2} r={sq / 2 - 1} fill="none" stroke="#fa412d" strokeWidth={2.5} />
      <Pc p="bP" x={c(0)} y={r(0)} s={sq} />
      <Pc p="wP" x={c(3)} y={r(2)} s={sq} />
      <Pc p="wP" x={c(2)} y={r(3)} s={sq} />
      <Pc p="wP" x={c(4)} y={r(3)} s={sq} />
      <Pc p="wB" x={c(3)} y={r(3)} s={sq} />
      <Pc p="wR" x={c(2)} y={r(4)} s={sq} />
      <Pc p="wK" x={c(3)} y={r(4)} s={sq} />
      <Arrow x1={c(3) + sq / 2} y1={r(3) + sq / 2} x2={c(0) + sq * 0.72} y2={r(0) + sq * 0.72} color="#5db3c9" w={4} />
    </svg>
  );
}

/** Escola Soviética: a "árvore de variantes" de Kotov — calcular com método. */
export function SovieticaScene({ className }: SceneProps) {
  const root = { x: 28, y: 60 };
  const mids = [
    { x: 84, y: 22 },
    { x: 84, y: 60 },
    { x: 84, y: 98 },
  ];
  const leaves = [
    [
      { x: 136, y: 10 },
      { x: 136, y: 32 },
    ],
    [
      { x: 136, y: 50 },
      { x: 136, y: 72 },
    ],
    [
      { x: 136, y: 88 },
      { x: 136, y: 110 },
    ],
  ];
  const best = (mi: number, li = -1) => mi === 1 && (li === -1 || li === 0);
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      {mids.map((m, mi) => (
        <g key={mi}>
          <line x1={root.x} y1={root.y} x2={m.x} y2={m.y} stroke={best(mi) ? '#f7c631' : '#8a5650'} strokeWidth={best(mi) ? 4 : 2.5} />
          {leaves[mi].map((l, li) => (
            <line
              key={li}
              x1={m.x}
              y1={m.y}
              x2={l.x}
              y2={l.y}
              stroke={best(mi, li) ? '#f7c631' : '#8a5650'}
              strokeWidth={best(mi, li) ? 4 : 2}
            />
          ))}
        </g>
      ))}
      {mids.map((m, mi) => (
        <g key={mi}>
          <circle cx={m.x} cy={m.y} r={8} fill={best(mi) ? '#f7c631' : '#e0594c'} />
          {leaves[mi].map((l, li) => (
            <circle key={li} cx={l.x} cy={l.y} r={best(mi, li) ? 8 : 5.5} fill={best(mi, li) ? '#f7c631' : '#f08a7f'} />
          ))}
        </g>
      ))}
      <path d="M132.4 50.4l2.6 2.6 4.6-5" stroke="#3a2a28" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x={44} y={33} fontSize={9.5} fontWeight={800} fill="#f3d9d6">
        e5
      </text>
      <text x={50} y={55} fontSize={9.5} fontWeight={800} fill="#ffe08a">
        Cd5!
      </text>
      <text x={42} y={93} fontSize={9.5} fontWeight={800} fill="#f3d9d6">
        Bxf6
      </text>
      <circle cx={root.x} cy={root.y} r={23} fill="#3a2a28" stroke="#e0594c" strokeWidth={3.5} />
      <Pc p="wN" x={root.x - 15} y={root.y - 15} s={30} />
    </svg>
  );
}

/** Fim da trilha: troféu. */
export function TrophyScene({ className }: SceneProps) {
  const confetti = [
    [18, 22, '#81b64c', 20],
    [34, 8, '#c9a063', -15],
    [128, 14, '#5db3c9', 30],
    [142, 34, '#e0594c', -25],
    [24, 58, '#e0594c', 40],
    [136, 64, '#81b64c', -40],
    [112, 4, '#f7c631', 10],
    [48, 30, '#5db3c9', 60],
  ] as const;
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      {confetti.map(([x, y, col, rot], i) => (
        <rect key={i} x={x} y={y} width={8} height={4} rx={1} fill={col} transform={`rotate(${rot} ${x + 4} ${y + 2})`} />
      ))}
      <path d="M52 34H40c-9 0-9 22 12 25" stroke="#d9a520" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M108 34h12c9 0 9 22-12 25" stroke="#d9a520" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M50 26h60v22c0 20-13 32-30 32S50 68 50 48z" fill="#f2c14e" stroke="#c7962b" strokeWidth={2.5} />
      <path d="M58 32h8v18c0 8 4 15 10 19-11-2-18-10-18-21z" fill="#fbe39a" opacity={0.8} />
      <rect x={74} y={80} width={12} height={12} fill="#d9a520" />
      <rect x={60} y={92} width={40} height={9} rx={3} fill="#7a5534" />
      <rect x={54} y={101} width={52} height={10} rx={3} fill="#5e3f24" />
      <Pc p="wK" x={68} y={34} s={24} />
    </svg>
  );
}

export const SCHOOL_SCENE: Record<School, (p: SceneProps) => React.ReactElement> = {
  fundamentos: FundamentosScene,
  classica: ClassicaScene,
  hipermoderna: HipermodernaScene,
  sovietica: SovieticaScene,
};

/** Medalha de fim de módulo. */
export function Medal({ school, done, className }: { school: School; done: boolean; className?: string }) {
  const id = uid(useId());
  const col = SCHOOL_COLOR[school];
  return (
    <svg viewBox="0 0 100 112" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`m${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={done ? '#fbe08a' : '#77736e'} />
          <stop offset="1" stopColor={done ? '#d49a1c' : '#4b4844'} />
        </linearGradient>
      </defs>
      <path d="M30 64 18 108l16-8 10 12 10-40z" fill={done ? col : '#55524e'} />
      <path d="M70 64 82 108l-16-8-10 12-10-40z" fill={done ? col : '#55524e'} opacity={0.85} />
      <circle cx={50} cy={46} r={40} fill="rgba(0,0,0,.3)" transform="translate(0 4)" />
      <circle cx={50} cy={46} r={40} fill={`url(#m${id})`} />
      <circle cx={50} cy={46} r={30} fill={done ? col : '#3c3a37'} stroke={done ? '#fff3c4' : '#5d5a56'} strokeWidth={3} />
      <image href={PIECE_URL[SCHOOL_PIECE[school]]} x={30} y={26} width={40} height={40} opacity={done ? 1 : 0.45} />
    </svg>
  );
}

/* ---------- Decorações laterais (telas largas) ---------- */

export function BookDeco({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M8 46c14-6 28-6 42 2v40c-14-8-28-8-42-2z" fill="#f3ead9" />
      <path d="M92 46c-14-6-28-6-42 2v40c14-8 28-8 42-2z" fill="#e6d9c2" />
      <path d="M8 86c14-6 28-6 42 2 14-8 28-8 42-2v4c-14-6-28-6-42 2-14-8-28-8-42-2z" fill="#a8753f" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <line x1={15} y1={56 + i * 7} x2={42} y2={58 + i * 7} stroke="#cdbfa6" strokeWidth={2} />
          <line x1={58} y1={58 + i * 7} x2={85} y2={56 + i * 7} stroke="#c4b393" strokeWidth={2} />
        </g>
      ))}
      <Pc p="wP" x={34} y={8} s={32} />
    </svg>
  );
}

export function ClockDeco({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect x={22} y={30} width={14} height={7} rx={2} fill="#c9a063" />
      <rect x={64} y={33} width={14} height={4} rx={2} fill="#c9a063" />
      <rect x={8} y={36} width={84} height={50} rx={9} fill="#7a5534" />
      <rect x={8} y={74} width={84} height={12} rx={6} fill="#5e3f24" />
      {[30, 70].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy={58} r={16} fill="#f6f1e7" stroke="#3b2a1a" strokeWidth={2.5} />
          <line x1={cx} y1={58} x2={cx} y2={47} stroke="#2b2b2b" strokeWidth={2.4} strokeLinecap="round" />
          <line x1={cx} y1={58} x2={cx + (i ? -8 : 7)} y2={58 + (i ? 3 : 4)} stroke="#2b2b2b" strokeWidth={2.4} strokeLinecap="round" />
        </g>
      ))}
      <path d="M79 44l7-4v8z" fill="#fa412d" />
    </svg>
  );
}

export function BulbDeco({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {[-60, -30, 0, 30, 60].map((a) => {
        const rad = ((a - 90) * Math.PI) / 180;
        return (
          <line
            key={a}
            x1={50 + Math.cos(rad) * 36}
            y1={42 + Math.sin(rad) * 36}
            x2={50 + Math.cos(rad) * 46}
            y2={42 + Math.sin(rad) * 46}
            stroke="#f7c631"
            strokeWidth={4}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={50} cy={42} r={26} fill="#f7c631" />
      <circle cx={42} cy={34} r={8} fill="#fde58f" opacity={0.8} />
      <rect x={38} y={64} width={24} height={8} rx={2} fill="#a9a6a1" />
      <rect x={40} y={72} width={20} height={7} rx={2} fill="#8b8883" />
      <rect x={44} y={79} width={12} height={6} rx={3} fill="#6d6a66" />
      <Pc p="wN" x={36} y={27} s={28} />
    </svg>
  );
}

export function ForkDeco({ className }: SceneProps) {
  const id = uid(useId());
  const sq = 26;
  const X = 11;
  const Y = 11;
  const cx = (c: number) => X + c * sq + sq / 2;
  const cy = (r: number) => Y + r * sq + sq / 2;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <BoardPart x={X} y={Y} sq={sq} cols={3} rows={3} file0={2} rank0={7} clip={`b${id}`} />
      <circle cx={cx(0)} cy={cy(0)} r={11} fill="none" stroke="#fa412d" strokeWidth={2.5} />
      <circle cx={cx(2)} cy={cy(0)} r={11} fill="none" stroke="#fa412d" strokeWidth={2.5} />
      <Pc p="bK" x={X} y={Y} s={sq} />
      <Pc p="bQ" x={X + 2 * sq} y={Y} s={sq} />
      <Pc p="wN" x={X + sq} y={Y + 2 * sq} s={sq} />
      <Arrow x1={cx(1)} y1={cy(2)} x2={cx(0) + 6} y2={cy(0) + 9} color="#81b64c" w={3} />
      <Arrow x1={cx(1)} y1={cy(2)} x2={cx(2) - 6} y2={cy(0) + 9} color="#81b64c" w={3} />
    </svg>
  );
}

export function CastleDeco({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <ellipse cx={50} cy={84} rx={40} ry={7} fill="rgba(0,0,0,.25)" />
      <Pc p="wK" x={10} y={36} s={44} />
      <Pc p="wR" x={50} y={40} s={40} />
      <path d="M30 30c10-16 30-16 40 0" stroke="#c9a063" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M70 30l-1-10-8 6z" fill="#c9a063" />
    </svg>
  );
}

export function TargetDeco({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx={50} cy={50} r={40} fill="#e0594c" />
      <circle cx={50} cy={50} r={30} fill="#f6f1e7" />
      <circle cx={50} cy={50} r={20} fill="#e0594c" />
      <circle cx={50} cy={50} r={10} fill="#f6f1e7" />
      <Pc p="bK" x={36} y={34} s={28} />
      <path d="M88 12 56 44" stroke="#5e3f24" strokeWidth={4} strokeLinecap="round" />
      <path d="M92 8l-12 2 2 10z" fill="#f7c631" />
    </svg>
  );
}

export const SCHOOL_DECOS: Record<School, ((p: SceneProps) => React.ReactElement)[]> = {
  fundamentos: [BulbDeco, ForkDeco],
  classica: [BookDeco, CastleDeco],
  hipermoderna: [BulbDeco, BookDeco],
  sovietica: [ClockDeco, TargetDeco],
};

