// Gera src/content/data/openings.json a partir da base de aberturas do Lichess
// (github.com/lichess-org/chess-openings — domínio público, CC0).
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { Chess } from 'chess.js';

const dir = 'data/openings';
const out = [];
for (const f of readdirSync(dir).filter((f) => f.endsWith('.tsv')).sort()) {
  const lines = readFileSync(`${dir}/${f}`, 'utf8').split('\n').slice(1);
  for (const line of lines) {
    if (!line.trim()) continue;
    const [eco, name, pgn] = line.split('\t');
    const sans = pgn
      .split(/\s+/)
      .filter((t) => t && !/^\d+\.$/.test(t))
      .map((t) => t.replace(/^\d+\./, ''));
    const c = new Chess();
    for (const s of sans) c.move(s);
    const epd = c.fen().split(' ').slice(0, 4).join(' ');
    out.push([eco, name, sans.join(' '), epd]);
  }
}
mkdirSync('src/content/data', { recursive: true });
writeFileSync('src/content/data/openings.json', JSON.stringify({ v: 1, source: 'lichess-org/chess-openings (CC0)', list: out }));
console.log(`openings.json: ${out.length} aberturas`);
