import type { Lesson, MasterGame, Puzzle, PlanItem, PlanModule } from './types';
import { fundamentos } from './lessons/fundamentos';
import { classica } from './lessons/classica';
import { hipermoderna } from './lessons/hipermoderna';
import { sovietica } from './lessons/sovietica';
import { taticas } from './lessons/taticas';
import { finais } from './lessons/finais';
import { GAMES as GAME_LIST } from './games';
import { PUZZLES as PUZZLE_LIST } from './puzzles';
import { PLAN as PLAN_LIST } from './plan';

export const LESSONS: Lesson[] = [...fundamentos, ...classica, ...hipermoderna, ...sovietica, ...taticas, ...finais];
export const lessonById = new Map(LESSONS.map((l) => [l.id, l]));

export const GAMES: MasterGame[] = GAME_LIST;
export const gameById = new Map(GAMES.map((g) => [g.id, g]));

export const PUZZLES: Puzzle[] = PUZZLE_LIST;
export const puzzleById = new Map(PUZZLES.map((p) => [p.id, p]));

export const PLAN: PlanModule[] = PLAN_LIST;

/** Lista linear de todos os itens do plano (na ordem). */
export const PLAN_ITEMS: { module: PlanModule; dayIndex: number; item: PlanItem }[] = PLAN.flatMap((m) =>
  m.days.flatMap((d, di) => d.items.map((item) => ({ module: m, dayIndex: di, item }))),
);

export function planItemHref(item: PlanItem): string {
  switch (item.type) {
    case 'lesson':
      return `/licao/${item.id}`;
    case 'game':
      return `/partida/${item.id}`;
    case 'puzzles':
      return `/puzzles${item.theme ? `?tema=${item.theme}` : ''}`;
    case 'drill':
      return '/treino';
  }
}

export function planItemTitle(item: PlanItem): string {
  switch (item.type) {
    case 'lesson':
      return lessonById.get(item.id)?.title ?? item.id;
    case 'game':
      return gameById.get(item.id)?.title ?? item.id;
    case 'puzzles':
      return item.label ?? `${item.count} puzzles`;
    case 'drill':
      return item.label ?? 'Treino de aberturas';
  }
}

/** Próximo item (lição ou partida) do plano depois de um id. */
export function nextPlanItemAfter(id: string): PlanItem | null {
  const idx = PLAN_ITEMS.findIndex((p) => (p.item.type === 'lesson' || p.item.type === 'game') && p.item.id === id);
  if (idx < 0) return null;
  for (let i = idx + 1; i < PLAN_ITEMS.length; i++) {
    const it = PLAN_ITEMS[i].item;
    if (it.type === 'lesson' || it.type === 'game') return it;
  }
  return null;
}

/** Puzzles por tema. */
export function puzzlesByTheme(theme?: string) {
  return theme ? PUZZLES.filter((p) => p.theme === theme) : PUZZLES;
}

export const THEMES: Record<string, string> = {
  garfo: 'Garfo (ataque duplo)',
  cravada: 'Cravada',
  espeto: 'Espeto',
  descoberto: 'Ataque descoberto',
  'xeque-duplo': 'Xeque duplo',
  remocao: 'Remoção do defensor',
  desvio: 'Desvio e atração',
  sobrecarga: 'Sobrecarga',
  corredor: 'Mate no corredor',
  sufocado: 'Mate sufocado',
  intermediario: 'Lance intermediário',
  'padroes-mate': 'Padrões de mate',
  pendurada: 'Peça pendurada',
  final: 'Finais',
  classicos: 'Golpes clássicos',
};
