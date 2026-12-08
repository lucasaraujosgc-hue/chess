// Mescla de progresso (mesma regra do app: em cada item vence o mais recente).
// Mantido em JS puro para o servidor rodar sem etapa de compilação.

function pick(x, y) {
  if (!x) return y;
  if (!y) return x;
  return (y.at ?? 0) > (x.at ?? 0) ? y : x;
}
function mergeRec(a = {}, b = {}) {
  const out = { ...a };
  for (const k of Object.keys(b)) out[k] = pick(a[k], b[k]);
  return out;
}

export function mergeProgress(a, b) {
  if (!a) return b;
  if (!b) return a;
  const seen = { ...(a.seen ?? {}) };
  for (const [k, v] of Object.entries(b.seen ?? {})) seen[k] = Math.max(seen[k] ?? 0, v);
  return {
    v: 1,
    settings: pick(a.settings, b.settings),
    lessons: mergeRec(a.lessons, b.lessons),
    cards: mergeRec(a.cards, b.cards),
    puzzle: pick(a.puzzle, b.puzzle),
    days: mergeRec(a.days, b.days),
    seen,
    updatedAt: Math.max(a.updatedAt ?? 0, b.updatedAt ?? 0),
  };
}
