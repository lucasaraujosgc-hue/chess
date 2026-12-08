// Modelo do progresso do aluno. É usado tanto no app (localStorage) quanto no
// servidor (SQLite), e a função de mescla permite estudar em vários aparelhos.

export interface Settings {
  sound: boolean;
  volume: number;
  animation: number; // ms
  coords: boolean;
  showDests: boolean;
  autoQueen: boolean;
  sessionMinutes: number;
  chesscomUser: string;
  /** ids das lições escolhidas como repertório */
  repWhite: string;
  repBlackE4: string;
  repBlackD4: string;
  at: number;
}

export interface LessonProgress {
  done: boolean;
  at: number;
  /** maior passo alcançado (para continuar de onde parou) */
  step?: number;
  /** acertos de primeira / desafios */
  score?: number;
  total?: number;
}

export interface SrsCard {
  id: string;
  due: number; // timestamp (ms)
  ivl: number; // intervalo em dias
  ease: number;
  reps: number;
  lapses: number;
  at: number;
}

export interface PuzzleState {
  rating: number;
  count: number;
  solved: number;
  streak: number;
  best: number;
  at: number;
  recent: { id: string; ok: boolean; at: number; r: number }[];
}

export interface DayActivity {
  xp: number;
  lessons: number;
  puzzles: number;
  drills: number;
  at: number;
}

export interface Progress {
  v: 1;
  settings: Settings;
  lessons: Record<string, LessonProgress>;
  cards: Record<string, SrsCard>;
  puzzle: PuzzleState;
  days: Record<string, DayActivity>;
  seen: Record<string, number>;
  updatedAt: number;
}

export const DEFAULT_SETTINGS: Settings = {
  sound: true,
  volume: 0.8,
  animation: 160,
  coords: true,
  showDests: true,
  autoQueen: false,
  sessionMinutes: 30,
  chesscomUser: '',
  repWhite: 'italiana',
  repBlackE4: 'abertas-pretas',
  repBlackD4: 'gambito-dama-recusado',
  at: 0,
};

export function emptyProgress(): Progress {
  return {
    v: 1,
    settings: { ...DEFAULT_SETTINGS },
    lessons: {},
    cards: {},
    puzzle: { rating: 800, count: 0, solved: 0, streak: 0, best: 800, at: 0, recent: [] },
    days: {},
    seen: {},
    updatedAt: 0,
  };
}

type Stamped = { at: number };
function pick<T extends Stamped>(x: T | undefined, y: T | undefined): T | undefined {
  if (!x) return y;
  if (!y) return x;
  return y.at > x.at ? y : x;
}
function mergeRec<T extends Stamped>(a: Record<string, T> = {}, b: Record<string, T> = {}): Record<string, T> {
  const out: Record<string, T> = { ...a };
  for (const k of Object.keys(b)) out[k] = pick(a[k], b[k])!;
  return out;
}

/** Mescla dois progressos: em cada item vence o mais recente. */
export function mergeProgress(a: Progress | null | undefined, b: Progress | null | undefined): Progress {
  const base = emptyProgress();
  if (!a && !b) return base;
  if (!a) return normalize(b!);
  if (!b) return normalize(a);
  const A = normalize(a);
  const B = normalize(b);
  const seen: Record<string, number> = { ...A.seen };
  for (const [k, v] of Object.entries(B.seen)) seen[k] = Math.max(seen[k] ?? 0, v);
  return {
    v: 1,
    settings: { ...DEFAULT_SETTINGS, ...pick(A.settings, B.settings)! },
    lessons: mergeRec(A.lessons, B.lessons),
    cards: mergeRec(A.cards, B.cards),
    puzzle: pick(A.puzzle, B.puzzle)!,
    days: mergeRec(A.days, B.days),
    seen,
    updatedAt: Math.max(A.updatedAt, B.updatedAt),
  };
}

export function normalize(p: Partial<Progress>): Progress {
  const e = emptyProgress();
  return {
    v: 1,
    settings: { ...e.settings, ...(p.settings ?? {}) },
    lessons: p.lessons ?? {},
    cards: p.cards ?? {},
    puzzle: { ...e.puzzle, ...(p.puzzle ?? {}) },
    days: p.days ?? {},
    seen: p.seen ?? {},
    updatedAt: p.updatedAt ?? 0,
  };
}
