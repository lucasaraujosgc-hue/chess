// Importa a base de puzzles do Lichess (domínio público, CC0) para o SQLite.
// Uso:  npm run import:puzzles             (baixa ~270 MB e filtra)
//       npm run import:puzzles -- arquivo.csv.zst   (usa um arquivo já baixado)
// Variáveis: PUZZLE_MIN (600), PUZZLE_MAX (2200), PUZZLE_LIMIT (250000), PUZZLE_MIN_PLAYS (200), PUZZLE_MIN_POP (85)
import { createReadStream } from 'node:fs';
import { Readable } from 'node:stream';
import { createInterface } from 'node:readline';
import zlib from 'node:zlib';
import { spawn } from 'node:child_process';
import { db } from './db.mjs';

const URL = 'https://database.lichess.org/lichess_db_puzzle.csv.zst';
const MIN = Number(process.env.PUZZLE_MIN || 600);
const MAX = Number(process.env.PUZZLE_MAX || 2200);
const LIMIT = Number(process.env.PUZZLE_LIMIT || 250000);
const MIN_PLAYS = Number(process.env.PUZZLE_MIN_PLAYS || 200);
const MIN_POP = Number(process.env.PUZZLE_MIN_POP || 85);

async function source() {
  const file = process.argv[2];
  const raw = file ? createReadStream(file) : Readable.fromWeb((await fetch(URL)).body);
  if (typeof zlib.createZstdDecompress === 'function') return raw.pipe(zlib.createZstdDecompress());
  // Node antigo: usa o binário zstd
  const z = spawn('zstd', ['-dc'], { stdio: ['pipe', 'pipe', 'inherit'] });
  raw.pipe(z.stdin);
  return z.stdout;
}

console.log(`Importando puzzles do Lichess (rating ${MIN}–${MAX}, até ${LIMIT.toLocaleString()})…`);
const input = await source();
const rl = createInterface({ input, crlfDelay: Infinity });
const ins = db.prepare('INSERT OR REPLACE INTO puzzles (id, fen, moves, rating, popularity, plays, themes, url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
let seen = 0;
let kept = 0;
db.exec('BEGIN');
for await (const line of rl) {
  if (!seen++ || !line) continue; // cabeçalho
  // PuzzleId,FEN,Moves,Rating,RatingDeviation,Popularity,NbPlays,Themes,GameUrl,OpeningTags
  const f = line.split(',');
  const rating = Number(f[3]);
  const pop = Number(f[5]);
  const plays = Number(f[6]);
  if (rating < MIN || rating > MAX || pop < MIN_POP || plays < MIN_PLAYS) continue;
  ins.run(f[0], f[1], f[2], rating, pop, plays, f[7], f[8]);
  kept++;
  if (kept % 5000 === 0) {
    db.exec('COMMIT');
    db.exec('BEGIN');
    process.stdout.write(`\r${kept.toLocaleString()} puzzles importados (${seen.toLocaleString()} lidos)…`);
  }
  if (kept >= LIMIT) break;
}
db.exec('COMMIT');
console.log(`\nPronto: ${kept.toLocaleString()} puzzles no banco.`);
process.exit(0);
