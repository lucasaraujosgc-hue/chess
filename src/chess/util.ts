import { Chess, type Move, type Square } from 'chess.js';

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export type Side = 'w' | 'b';
export const sideToColor = (s: Side) => (s === 'w' ? 'white' : 'black') as 'white' | 'black';

/** Mapa casa -> destinos legais, no formato que o tabuleiro espera. */
export function destsOf(chess: Chess): Map<string, string[]> {
  const m = new Map<string, string[]>();
  for (const mv of chess.moves({ verbose: true }) as Move[]) {
    const arr = m.get(mv.from) ?? [];
    if (!arr.includes(mv.to)) arr.push(mv.to);
    m.set(mv.from, arr);
  }
  return m;
}

/** Casa do rei em xeque (ou null). */
export function checkSquare(chess: Chess): string | null {
  if (!chess.inCheck()) return null;
  const turn = chess.turn();
  for (const row of chess.board()) for (const p of row) if (p && p.type === 'k' && p.color === turn) return p.square;
  return null;
}

export function safeChess(fen?: string): Chess {
  try {
    return new Chess(fen ?? START_FEN);
  } catch {
    return new Chess();
  }
}

/** Tenta um lance (SAN ou objeto); devolve o lance ou null sem lançar exceção. */
export function tryMove(chess: Chess, mv: string | { from: string; to: string; promotion?: string }): Move | null {
  try {
    return chess.move(mv as never) as Move;
  } catch {
    return null;
  }
}

/** Normaliza SAN para comparação (ignora +, #, !, ?). */
export const normSan = (s: string) => s.replace(/[+#!?]/g, '').replace(/^0-0-0$/, 'O-O-O').replace(/^0-0$/, 'O-O');

/** Converte UCI (e2e4, e7e8q) em objeto de lance. */
export function uciToObj(uci: string) {
  return { from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci.length > 4 ? uci[4] : undefined };
}

/** FEN sem os contadores de lances (posição + vez + roques + en passant). */
export function epd(fen: string) {
  return fen.split(' ').slice(0, 4).join(' ');
}

/** Lista de SANs a partir de uma string "1. e4 e5 2. Nf3 ..." */
export function parseMoves(text: string): string[] {
  return text
    .replace(/\{[^}]*\}/g, ' ')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\$\d+/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^\d+\.(\.\.)?/, '').trim())
    .filter((t) => t && !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(t) && !/^\d+\.+$/.test(t));
}

/** Aplica uma sequência de lances a partir de um FEN; lança erro se algum for ilegal. */
export function playLine(fen: string | undefined, sans: string[]): { chess: Chess; moves: Move[] } {
  const chess = safeChess(fen);
  const moves: Move[] = [];
  for (const s of sans) {
    const m = tryMove(chess, s);
    if (!m) throw new Error(`Lance ilegal: ${s} em ${chess.fen()}`);
    moves.push(m);
  }
  return { chess, moves };
}

export const SQUARES: Square[] = (() => {
  const out: Square[] = [];
  for (const r of '87654321') for (const f of 'abcdefgh') out.push((f + r) as Square);
  return out;
})();

/** Número do lance e se é das pretas, a partir do índice de meio-lance (ply começa em 1). */
export function moveNumberLabel(ply: number, startTurn: Side = 'w', startFull = 1) {
  const offset = startTurn === 'b' ? 1 : 0;
  const idx = ply - 1 + offset;
  const num = startFull + Math.floor(idx / 2);
  const black = idx % 2 === 1;
  return { num, black };
}
