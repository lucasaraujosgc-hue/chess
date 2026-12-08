// Copia o Stockfish (versão "lite single-threaded", ~1,7 MB, GPLv3) do pacote npm
// para public/engine, onde o app o carrega como Web Worker.
import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
let dir;
try {
  dir = join(dirname(require.resolve('stockfish/package.json')), 'bin');
} catch {
  console.warn('stockfish não instalado — a análise no navegador ficará indisponível.');
  process.exit(0);
}
mkdirSync('public/engine', { recursive: true });
for (const f of ['stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm']) {
  const src = join(dir, f);
  if (!existsSync(src)) {
    console.warn('arquivo ausente:', src);
    continue;
  }
  copyFileSync(src, join('public/engine', f.replace('stockfish-19-lite-single', 'stockfish')));
}
console.log('Stockfish copiado para public/engine/');
