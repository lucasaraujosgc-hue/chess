// Geometria das setas, no estilo do Chess.com (setas grossas, semitransparentes
// e em "L" quando o lance é de cavalo). Unidades: 1 = uma casa; tabuleiro = 8x8.

export type P = [number, number];

const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
const mul = (a: P, k: number): P => [a[0] * k, a[1] * k];
const dot = (a: P, b: P) => a[0] * b[0] + a[1] * b[1];
const len = (a: P) => Math.hypot(a[0], a[1]);
const norm = (a: P): P => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l];
};
const perp = (d: P): P => [-d[1], d[0]];

/** Pontos (centros das casas) do caminho de uma seta, em coordenadas de tela 0..8. */
export function arrowPoints(x0: number, y0: number, x1: number, y1: number): P[] {
  const a: P = [x0 + 0.5, y0 + 0.5];
  const b: P = [x1 + 0.5, y1 + 0.5];
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  // Lance de cavalo: seta em L — primeiro a perna longa, depois a curta.
  if ((dx === 1 && dy === 2) || (dx === 2 && dy === 1)) {
    const corner: P = dy === 2 ? [a[0], b[1]] : [b[0], a[1]];
    return [a, corner, b];
  }
  return [a, b];
}

function offsetPolyline(path: P[], off: number): P[] {
  const out: P[] = [];
  const dir = (i: number) => norm(sub(path[i + 1], path[i]));
  for (let i = 0; i < path.length; i++) {
    if (i === 0) out.push(add(path[0], mul(perp(dir(0)), off)));
    else if (i === path.length - 1) out.push(add(path[i], mul(perp(dir(i - 1)), off)));
    else {
      const n1 = perp(dir(i - 1));
      const n2 = perp(dir(i));
      const m = norm(add(n1, n2));
      const k = off / (dot(m, n1) || 1);
      out.push(add(path[i], mul(m, k)));
    }
  }
  return out;
}

/**
 * Polígono da seta (corpo + ponta). w = meia largura do corpo,
 * hw = meia largura da ponta, hl = comprimento da ponta.
 */
export function arrowPolygon(pts: P[], w = 0.1, hw = 0.24, hl = 0.4, tipExtra = 0.08): P[] {
  const n = pts.length;
  const prev = pts[n - 2];
  const d = norm(sub(pts[n - 1], prev));
  const tip = add(pts[n - 1], mul(d, tipExtra));
  const base = sub(tip, mul(d, hl));
  const shaft: P[] = [...pts.slice(0, n - 1), base];
  const left = offsetPolyline(shaft, w);
  const right = offsetPolyline(shaft, -w).reverse();
  const nrm = perp(d);
  return [...left, add(base, mul(nrm, hw)), tip, add(base, mul(nrm, -hw)), ...right];
}

export function polygonToPath(poly: P[]): string {
  return 'M' + poly.map((p) => `${p[0].toFixed(3)},${p[1].toFixed(3)}`).join('L') + 'Z';
}
