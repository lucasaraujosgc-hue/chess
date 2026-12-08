// Cliente UCI mínimo. Usa um Stockfish nativo se STOCKFISH_PATH estiver definido
// (mais rápido; no Debian/Ubuntu: apt install stockfish), senão o Stockfish WASM do npm.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);

function engineCommand() {
  const native = process.env.STOCKFISH_PATH;
  if (native && existsSync(native)) return [native, []];
  for (const p of ['/usr/games/stockfish', '/usr/bin/stockfish']) if (existsSync(p)) return [p, []];
  const dir = join(dirname(require.resolve('stockfish/package.json')), 'bin');
  const file = existsSync(join(dir, 'stockfish-19-lite-single.js')) ? 'stockfish-19-lite-single.js' : 'stockfish-19-single.js';
  return [process.execPath, [join(dir, file)]];
}

export class UciEngine {
  constructor() {
    const [cmd, args] = engineCommand();
    this.proc = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'ignore'] });
    this.buf = '';
    this.waiters = [];
    this.lines = [];
    this.proc.stdout.on('data', (d) => {
      this.buf += d.toString();
      let i;
      while ((i = this.buf.indexOf('\n')) >= 0) {
        const line = this.buf.slice(0, i).trim();
        this.buf = this.buf.slice(i + 1);
        this.onLine(line);
      }
    });
    this.send('uci');
    this.send('setoption name Hash value 64');
  }
  send(cmd) {
    this.proc.stdin.write(cmd + '\n');
  }
  onLine(line) {
    this.lines.push(line);
    const w = this.waiters[0];
    if (w && w.test(line)) {
      this.waiters.shift();
      const out = this.lines;
      this.lines = [];
      w.resolve(out);
    }
  }
  wait(test) {
    return new Promise((resolve) => this.waiters.push({ test, resolve }));
  }
  async ready() {
    this.send('isready');
    await this.wait((l) => l === 'readyok');
  }
  /** Avalia a posição: score do ponto de vista de quem joga (cp; mate convertido). */
  async analyse(fen, depth = 10, multipv = 1) {
    this.lines = [];
    this.send(`setoption name MultiPV value ${multipv}`);
    this.send(`position fen ${fen}`);
    this.send(`go depth ${depth}`);
    const out = await this.wait((l) => l.startsWith('bestmove'));
    const best = out[out.length - 1].split(/\s+/)[1];
    const pvs = new Map();
    for (const l of out) {
      if (!l.startsWith('info') || !l.includes(' pv ')) continue;
      const mpv = +(/ multipv (\d+)/.exec(l)?.[1] ?? 1);
      const cp = /score cp (-?\d+)/.exec(l);
      const mate = /score mate (-?\d+)/.exec(l);
      let score = 0;
      if (cp) score = +cp[1];
      if (mate) score = +mate[1] > 0 ? 10000 - +mate[1] * 10 : -10000 - +mate[1] * 10;
      pvs.set(mpv, { score, move: l.split(' pv ')[1].split(/\s+/)[0] });
    }
    return { best: best === '(none)' ? null : best, lines: [...pvs.entries()].sort((a, b) => a[0] - b[0]).map((e) => e[1]) };
  }
  quit() {
    try {
      this.send('quit');
      this.proc.kill();
    } catch {}
  }
}
