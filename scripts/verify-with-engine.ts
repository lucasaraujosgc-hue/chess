// Confere os puzzles embutidos com o Stockfish: cada lance do aluno precisa ser
// o melhor lance da posição (ou um mate). Uso: npm run verify:engine
// (lento: alguns segundos por puzzle)
import { Chess } from 'chess.js';
import { PUZZLES } from '../src/content/index';
import { UciEngine } from '../server/engine.mjs';

const DEPTH = Number(process.env.DEPTH || 16);
const eng = new UciEngine();
await eng.ready();
let bad = 0;
for (const p of PUZZLES) {
  const c = new Chess(p.fen);
  if (p.pre) c.move(p.pre);
  const sans = p.moves.split(/\s+/);
  const notes: string[] = [];
  for (let i = 0; i < sans.length; i++) {
    if (i % 2 === 0) {
      const r = await eng.analyse(c.fen(), DEPTH, 2);
      const best = r.lines[0];
      const mv = c.move(sans[i]);
      const uci = mv.from + mv.to + (mv.promotion ?? '');
      const alts = (p.alts?.[i] ?? []).map((a) => {
        const t = new Chess(mv.before);
        const m = t.move(a);
        return m.from + m.to + (m.promotion ?? '');
      });
      const isMate = c.isCheckmate();
      // numa sequência de mate forçado, só reclama se o motor achar um mate mais curto por outro caminho
      const forcedMate = sans[sans.length - 1].includes('#');
      const engineSeesMate = (best?.score ?? 0) > 9000;
      if (best && best.move !== uci && !alts.includes(best.move) && !isMate && (!forcedMate || engineSeesMate)) {
        notes.push(`lance ${i + 1} (${sans[i]}): o Stockfish prefere ${best.move} (${best.score})`);
      }
    } else c.move(sans[i]);
  }
  if (notes.length) {
    bad++;
    console.log(`! ${p.id}: ${notes.join('; ')}`);
  } else console.log(`✓ ${p.id}`);
}
eng.quit();
console.log(bad ? `${bad} puzzle(s) para revisar` : 'Todos os puzzles conferem com o motor.');
process.exit(bad ? 1 : 0);
