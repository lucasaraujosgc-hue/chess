// Stockfish 19 (WASM, single-thread) rodando num Web Worker.
import { Chess } from 'chess.js';

export interface EngineLine {
  multipv: number;
  depth: number;
  /** avaliação do ponto de vista das BRANCAS */
  cp?: number;
  mate?: number;
  pv: string[]; // UCI
}

interface Search {
  cmds: string[];
  onInfo?: (lines: EngineLine[]) => void;
  resolve?: (best: string | null) => void;
  turn: 'w' | 'b';
  lines: EngineLine[];
}

class StockfishEngine {
  private w: Worker | null = null;
  private current: Search | null = null;
  private pending: Search | null = null;
  private failed = false;
  private readyResolve: (() => void) | null = null;
  ready: Promise<void> | null = null;

  get available() {
    return !this.failed && typeof Worker !== 'undefined' && typeof WebAssembly !== 'undefined';
  }

  private boot() {
    if (this.w || this.failed) return;
    try {
      this.w = new Worker(new URL('./engine/stockfish.js', document.baseURI).href);
    } catch {
      this.failed = true;
      return;
    }
    this.ready = new Promise((r) => (this.readyResolve = r));
    this.w.onmessage = (e) => this.onLine(String(e.data));
    this.w.onerror = () => {
      this.failed = true;
    };
    this.w.postMessage('uci');
    this.w.postMessage('setoption name Hash value 32');
    this.w.postMessage('isready');
  }

  private onLine(line: string) {
    if (line === 'readyok') {
      this.readyResolve?.();
      return;
    }
    const s = this.current;
    if (!s) return;
    if (line.startsWith('info') && line.includes(' pv ')) {
      const depth = +(/ depth (\d+)/.exec(line)?.[1] ?? 0);
      const mpv = +(/ multipv (\d+)/.exec(line)?.[1] ?? 1);
      const cp = /score cp (-?\d+)/.exec(line);
      const mate = /score mate (-?\d+)/.exec(line);
      const pv = line.split(' pv ')[1]?.trim().split(/\s+/) ?? [];
      const sign = s.turn === 'w' ? 1 : -1;
      const l: EngineLine = { multipv: mpv, depth, pv };
      if (cp) l.cp = sign * +cp[1];
      if (mate) l.mate = sign * +mate[1];
      s.lines[mpv - 1] = l;
      if (mpv === 1 || s.lines.length > 1) s.onInfo?.(s.lines.filter(Boolean));
    } else if (line.startsWith('bestmove')) {
      const best = line.split(/\s+/)[1];
      this.current = null;
      s.resolve?.(best && best !== '(none)' ? best : null);
      if (this.pending) {
        const p = this.pending;
        this.pending = null;
        this.run(p);
      }
    }
  }

  private run(s: Search) {
    this.current = s;
    for (const c of s.cmds) this.w!.postMessage(c);
  }

  private search(fen: string, go: string, opts: { multipv?: number; skill?: number; onInfo?: (l: EngineLine[]) => void }) {
    this.boot();
    return new Promise<string | null>((resolve) => {
      if (!this.w) return resolve(null);
      const turn = (fen.split(' ')[1] ?? 'w') as 'w' | 'b';
      const cmds = [
        `setoption name MultiPV value ${opts.multipv ?? 1}`,
        `setoption name Skill Level value ${opts.skill ?? 20}`,
        `position fen ${fen}`,
        go,
      ];
      const s: Search = { cmds, onInfo: opts.onInfo, resolve, turn, lines: [] };
      if (this.current) {
        // cancela a busca atual; a nova começa quando o "bestmove" dela chegar
        if (this.pending) this.pending.resolve?.(null);
        this.pending = s;
        this.w.postMessage('stop');
      } else this.run(s);
    });
  }

  /** Análise contínua (até a profundidade pedida), com atualizações. */
  analyze(fen: string, onInfo: (lines: EngineLine[]) => void, depth = 18, multipv = 3) {
    return this.search(fen, `go depth ${depth}`, { multipv, onInfo });
  }

  /** Melhor lance para o computador jogar. */
  bestMove(fen: string, opts: { movetime?: number; depth?: number; skill?: number } = {}) {
    const go = opts.depth ? `go depth ${opts.depth}` : `go movetime ${opts.movetime ?? 600}`;
    return this.search(fen, go, { skill: opts.skill });
  }

  stop() {
    if (this.current) this.w?.postMessage('stop');
    if (this.pending) {
      this.pending.resolve?.(null);
      this.pending = null;
    }
  }
}

export const engine = new StockfishEngine();

/** Converte uma linha UCI em SAN a partir de um FEN. */
export function pvToSan(fen: string, pv: string[], max = 8): string[] {
  const c = new Chess(fen);
  const out: string[] = [];
  for (const u of pv.slice(0, max)) {
    try {
      const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      out.push(m.san);
    } catch {
      break;
    }
  }
  return out;
}
