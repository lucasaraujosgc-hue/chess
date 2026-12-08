// Repetição espaçada (variação do SM-2, o algoritmo do Anki) para fixar linhas de abertura
// e reforçar puzzles errados.
import type { SrsCard } from './progress-model';

const DAY = 24 * 60 * 60 * 1000;

export function newCard(id: string): SrsCard {
  return { id, due: Date.now(), ivl: 0, ease: 2.5, reps: 0, lapses: 0, at: Date.now() };
}

/**
 * quality: 5 = perfeito, 4 = com hesitação/dica, 3 = 1 erro, 1-2 = esqueceu.
 */
export function review(card: SrsCard, quality: number): SrsCard {
  const c = { ...card };
  const now = Date.now();
  if (quality < 3) {
    c.lapses += 1;
    c.reps = 0;
    c.ivl = 0;
    c.ease = Math.max(1.3, c.ease - 0.2);
    c.due = now + 10 * 60 * 1000; // volta em 10 minutos
  } else {
    c.reps += 1;
    if (c.reps === 1) c.ivl = 1;
    else if (c.reps === 2) c.ivl = 3;
    else c.ivl = Math.round(c.ivl * c.ease);
    c.ease = Math.max(1.3, c.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
    // pequeno "fuzz" para não acumular tudo no mesmo dia
    const fuzz = c.ivl > 2 ? Math.round((Math.random() - 0.5) * Math.min(4, c.ivl * 0.1)) : 0;
    c.due = now + (c.ivl + fuzz) * DAY;
  }
  c.at = now;
  return c;
}

export const isDue = (c: SrsCard, now = Date.now()) => c.due <= now;

export function describeInterval(c: SrsCard) {
  if (c.ivl <= 0) return 'hoje';
  if (c.ivl === 1) return 'amanhã';
  if (c.ivl < 30) return `em ${c.ivl} dias`;
  return `em ${Math.round(c.ivl / 30)} mês(es)`;
}
