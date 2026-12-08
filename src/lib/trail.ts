// A trilha: o plano de estudos visto como um caminho de "dias" a seguir em ordem.
import { PLAN, lessonById, planItemHref, planItemTitle } from '../content';
import type { LessonKind, PlanDay, PlanItem, PlanModule } from '../content/types';
import type { Progress } from './progress-model';

export interface TrailDay {
  /** posição na trilha (0, 1, 2…) */
  i: number;
  /** número do dia mostrado ao aluno (1…43) */
  n: number;
  module: PlanModule;
  dayIndex: number;
  day: PlanDay;
  /** itens que contam para concluir o dia (lições e partidas) */
  main: PlanItem[];
}

export const TRAIL: TrailDay[] = PLAN.flatMap((module) => module.days.map((day, dayIndex) => ({ module, dayIndex, day }))).map((d, i) => ({
  ...d,
  i,
  n: i + 1,
  main: d.day.items.filter((it) => it.type === 'lesson' || it.type === 'game'),
}));

export const TOTAL_DAYS = TRAIL.length;

export function itemDone(p: Progress, it: PlanItem) {
  if (it.type === 'lesson') return !!p.lessons[it.id]?.done;
  if (it.type === 'game') return !!p.lessons[`game:${it.id}`]?.done;
  return false;
}

export function dayDone(p: Progress, d: TrailDay) {
  return d.main.every((it) => itemDone(p, it));
}

/** Primeiro dia ainda não concluído (null = trilha completa). */
export function currentTrailDay(p: Progress): TrailDay | null {
  return TRAIL.find((d) => !dayDone(p, d)) ?? null;
}

/** Compatível com a versão antiga (usada pela lista do plano). */
export function currentDay(p: Progress) {
  const d = currentTrailDay(p);
  return d ? { module: d.module, index: d.dayIndex, day: d.day } : null;
}

export interface TrailStep {
  day: TrailDay;
  item: PlanItem;
  href: string;
  title: string;
  /** já existe algum item concluído neste dia */
  started: boolean;
}

/** O próximo passo da trilha: o primeiro item ainda não feito do dia atual. */
export function nextStep(p: Progress): TrailStep | null {
  const day = currentTrailDay(p);
  if (!day) return null;
  const item = day.main.find((it) => !itemDone(p, it)) ?? day.main[0];
  return {
    day,
    item,
    href: planItemHref(item),
    title: planItemTitle(item),
    started: day.main.some((it) => itemDone(p, it)),
  };
}

/** O item faz parte da trilha? (para oferecer "Continuar a trilha" ao terminar) */
export function inTrail(kind: 'lesson' | 'game', id: string) {
  return TRAIL.some((d) => d.main.some((it) => it.type === kind && it.id === id));
}

export type NodeKind = 'game' | LessonKind;

/** Tipo do dia (pelo primeiro item), para escolher o ícone do nó. */
export function dayKind(d: TrailDay): NodeKind {
  const first = d.main[0];
  if (!first || first.type === 'game') return 'game';
  return (first.type === 'lesson' && lessonById.get(first.id)?.kind) || 'principios';
}

export const KIND_LABEL: Record<NodeKind, string> = {
  game: 'Partida de mestre',
  metodo: 'Método',
  principios: 'Princípios',
  abertura: 'Abertura',
  defesa: 'Defesa',
  'meio-jogo': 'Meio-jogo',
  final: 'Final',
  tatica: 'Tática',
  escola: 'A escola',
};
