// Tabuleiro interativo inspirado no funcionamento do Chess.com:
//  • clique ou arraste para mover; pontos nos lances legais e anéis nas capturas
//  • destaque amarelo do último lance e da peça selecionada
//  • botão direito: clique marca a casa, arraste desenha seta (cavalo = seta em L)
//    Shift = verde, Ctrl/Cmd = azul, Alt = amarelo; clique esquerdo limpa tudo
//  • no celular, o "lápis" liga o modo desenho
//  • janela de promoção vertical (Dama, Cavalo, Torre, Bispo)
//  • selos de certo/errado/!!/?? no canto da casa
import { arrowPoints, arrowPolygon, polygonToPath } from './geometry';
import { badgeSvg, type BadgeKind } from './badges';

export type Color = 'white' | 'black';
export type PieceCode = `${'w' | 'b'}${'K' | 'Q' | 'R' | 'B' | 'N' | 'P'}`;
export type Brush = 'orange' | 'green' | 'red' | 'blue' | 'yellow';
export type Promo = 'q' | 'r' | 'b' | 'n';
export interface Shape {
  orig: string;
  dest?: string;
  brush?: Brush;
}
export interface Badge {
  square: string;
  kind: BadgeKind;
}

export interface BoardConfig {
  fen: string;
  orientation: Color;
  movable: Color | 'both' | null;
  dests: Map<string, string[]>;
  lastMove: [string, string] | null;
  check: string | null;
  shapes: Shape[];
  badges: Badge[];
  coordinates: boolean;
  animation: number;
  showDests: boolean;
  drawMode: boolean;
  drawBrush: Brush;
  autoQueen: boolean;
  onMove?: (orig: string, dest: string, promotion?: Promo) => void;
  onUserShapes?: (shapes: Shape[]) => void;
}

export const ARROW_COLORS: Record<Brush, string> = {
  orange: 'rgba(255,170,0,0.8)',
  green: 'rgba(150,190,70,0.85)',
  red: 'rgba(235,80,60,0.85)',
  blue: 'rgba(72,160,220,0.85)',
  yellow: 'rgba(250,215,60,0.85)',
};
export const SQUARE_COLORS: Record<Brush, string> = {
  orange: 'rgba(255,170,0,0.8)',
  green: 'rgba(172,206,89,0.8)',
  red: 'rgba(235,97,80,0.8)',
  blue: 'rgba(82,176,220,0.8)',
  yellow: 'rgba(255,215,64,0.8)',
};

const FILES = 'abcdefgh';
export const keyToFR = (k: string): [number, number] => [k.charCodeAt(0) - 97, k.charCodeAt(1) - 49];
export const frToKey = (f: number, r: number) => FILES[f] + (r + 1);
const isKey = (k: string | undefined): k is string => !!k && /^[a-h][1-8]$/.test(k);

export function parsePlacement(fen: string): Map<string, PieceCode> {
  const m = new Map<string, PieceCode>();
  const rows = fen.trim().split(/\s+/)[0].split('/');
  for (let i = 0; i < 8 && i < rows.length; i++) {
    let f = 0;
    for (const ch of rows[i]) {
      if (ch >= '1' && ch <= '8') f += +ch;
      else {
        const color = ch === ch.toUpperCase() ? 'w' : 'b';
        if (f < 8) m.set(frToKey(f, 7 - i), (color + ch.toUpperCase()) as PieceCode);
        f++;
      }
    }
  }
  return m;
}

const DEFAULTS: BoardConfig = {
  fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  orientation: 'white',
  movable: null,
  dests: new Map(),
  lastMove: null,
  check: null,
  shapes: [],
  badges: [],
  coordinates: true,
  animation: 160,
  showDests: true,
  drawMode: false,
  drawBrush: 'green',
  autoQueen: false,
};

interface DragState {
  orig: string;
  el: HTMLElement;
  pointerId: number;
  startX: number;
  startY: number;
  started: boolean;
  wasSelected: boolean;
  touch: boolean;
}
interface DrawState {
  orig: string;
  dest: string;
  brush: Brush;
  squareBrush: Brush;
  pointerId: number;
}

const svgNS = 'http://www.w3.org/2000/svg';

export class Board {
  readonly el: HTMLDivElement;
  private cfg: BoardConfig = { ...DEFAULTS };
  private squaresSvg: SVGSVGElement;
  private hlLayer: HTMLDivElement;
  private hintLayer: HTMLDivElement;
  private pieceLayer: HTMLDivElement;
  private arrowSvg: SVGSVGElement;
  private badgeLayer: HTMLDivElement;
  private promoLayer: HTMLDivElement;
  private hoverEl: HTMLDivElement;
  private pieces = new Map<string, HTMLDivElement>();
  private placement = new Map<string, PieceCode>();
  private selected: string | null = null;
  private drag: DragState | null = null;
  private drawing: DrawState | null = null;
  private userShapes: Shape[] = [];
  private promoting = false;
  private ro: ResizeObserver;
  private renderedOrientation: Color | null = null;
  private renderedCoords: boolean | null = null;

  constructor(container: HTMLElement, cfg: Partial<BoardConfig> = {}) {
    this.el = document.createElement('div');
    this.el.className = 'cb';
    this.squaresSvg = document.createElementNS(svgNS, 'svg');
    this.squaresSvg.setAttribute('class', 'cb-squares');
    this.squaresSvg.setAttribute('viewBox', '0 0 8 8');
    this.squaresSvg.setAttribute('preserveAspectRatio', 'none');
    this.hlLayer = this.layer('cb-layer');
    this.hintLayer = this.layer('cb-layer');
    this.pieceLayer = this.layer('cb-layer');
    this.arrowSvg = document.createElementNS(svgNS, 'svg');
    this.arrowSvg.setAttribute('class', 'cb-arrows');
    this.arrowSvg.setAttribute('viewBox', '0 0 8 8');
    this.badgeLayer = this.layer('cb-layer');
    this.promoLayer = this.layer('cb-promo-layer');
    this.hoverEl = document.createElement('div');
    this.hoverEl.className = 'cb-hover';
    this.hoverEl.style.display = 'none';
    this.el.append(
      this.squaresSvg,
      this.hlLayer,
      this.hintLayer,
      this.pieceLayer,
      this.hoverEl,
      this.arrowSvg,
      this.badgeLayer,
      this.promoLayer,
    );
    container.appendChild(this.el);

    this.el.addEventListener('pointerdown', this.onPointerDown);
    this.el.addEventListener('pointermove', this.onPointerMove);
    this.el.addEventListener('pointerup', this.onPointerUp);
    this.el.addEventListener('pointercancel', this.onPointerCancel);
    this.el.addEventListener('contextmenu', (e) => e.preventDefault());
    this.ro = new ResizeObserver(() => this.updateSize());
    this.ro.observe(this.el);
    this.set(cfg, false);
  }

  private layer(cls: string) {
    const d = document.createElement('div');
    d.className = cls;
    return d;
  }

  private updateSize() {
    const w = this.el.getBoundingClientRect().width;
    if (w > 0) this.el.style.setProperty('--sq', `${w / 8}px`);
  }

  destroy() {
    this.ro.disconnect();
    this.el.remove();
  }

  getUserShapes() {
    return this.userShapes.slice();
  }
  clearUserShapes() {
    if (this.userShapes.length) {
      this.userShapes = [];
      this.renderShapes();
      this.cfg.onUserShapes?.([]);
    }
  }

  /** Atualiza a configuração e redesenha só o necessário. */
  set(partial: Partial<BoardConfig>, animate = true) {
    const has = (k: keyof BoardConfig) => k in partial && partial[k] !== undefined;
    this.cfg = { ...this.cfg, ...partial };
    const c = this.cfg;
    const orientationChanged = this.renderedOrientation !== c.orientation || this.renderedCoords !== c.coordinates;
    let piecesChanged = false;
    if (orientationChanged) {
      this.renderSquares();
      this.renderPieces(parsePlacement(c.fen), false, true);
      piecesChanged = true;
    } else if (has('fen')) {
      const next = parsePlacement(c.fen);
      if (!this.samePlacement(next)) {
        this.cancelDrag();
        this.renderPieces(next, animate && c.animation > 0, false);
        piecesChanged = true;
      }
    }
    let selectionChanged = false;
    if (this.selected && (piecesChanged || has('movable') || has('dests'))) {
      // a seleção deixa de valer se a peça sumiu ou mudou de dono
      const p = this.placement.get(this.selected);
      if (!p || !this.canMove(p)) {
        this.selected = null;
        selectionChanged = true;
      }
    }
    if (orientationChanged || piecesChanged || selectionChanged || has('lastMove') || has('check') || has('shapes'))
      this.renderHighlights();
    if (orientationChanged || piecesChanged || selectionChanged || has('dests') || has('showDests')) this.renderHints();
    if (orientationChanged || has('shapes')) this.renderShapes();
    if (orientationChanged || has('badges')) this.renderBadges();
  }

  get config(): Readonly<BoardConfig> {
    return this.cfg;
  }

  // ---------- coordenadas ----------
  private view(k: string): [number, number] {
    const [f, r] = keyToFR(k);
    return this.cfg.orientation === 'white' ? [f, 7 - r] : [7 - f, r];
  }
  private keyFromView(x: number, y: number) {
    return this.cfg.orientation === 'white' ? frToKey(x, 7 - y) : frToKey(7 - x, y);
  }
  private keyAt(clientX: number, clientY: number): string | null {
    const b = this.el.getBoundingClientRect();
    const x = Math.floor(((clientX - b.left) / b.width) * 8);
    const y = Math.floor(((clientY - b.top) / b.height) * 8);
    if (x < 0 || x > 7 || y < 0 || y > 7) return null;
    return this.keyFromView(x, y);
  }
  private place(el: HTMLElement, k: string) {
    const [x, y] = this.view(k);
    el.style.transform = `translate(${x * 100}%, ${y * 100}%)`;
  }

  // ---------- casas e coordenadas ----------
  private renderSquares() {
    const s = this.squaresSvg;
    const o = this.cfg.orientation;
    let html = '<rect width="8" height="8" class="cb-light"/>';
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++) if ((x + y) % 2 === 1) html += `<rect x="${x}" y="${y}" width="1" height="1" class="cb-dark"/>`;
    if (this.cfg.coordinates) {
      for (let y = 0; y < 8; y++) {
        const rank = o === 'white' ? 8 - y : y + 1;
        const cls = y % 2 === 0 ? 'cb-coord-on-light' : 'cb-coord-on-dark';
        html += `<text x="0.06" y="${y + 0.25}" class="cb-coord ${cls}">${rank}</text>`;
      }
      for (let x = 0; x < 8; x++) {
        const file = o === 'white' ? FILES[x] : FILES[7 - x];
        const cls = (x + 7) % 2 === 0 ? 'cb-coord-on-light' : 'cb-coord-on-dark';
        html += `<text x="${x + 0.94}" y="7.94" text-anchor="end" class="cb-coord ${cls}">${file}</text>`;
      }
    }
    s.innerHTML = html;
    this.renderedOrientation = o;
    this.renderedCoords = this.cfg.coordinates;
  }

  // ---------- peças ----------
  private samePlacement(next: Map<string, PieceCode>) {
    if (next.size !== this.placement.size) return false;
    for (const [k, p] of next) if (this.placement.get(k) !== p) return false;
    return true;
  }

  private makePiece(p: PieceCode, k: string) {
    const el = document.createElement('div');
    el.className = `cb-piece pc ${p}`;
    el.dataset.piece = p;
    this.place(el, k);
    this.pieceLayer.appendChild(el);
    return el;
  }

  private renderPieces(next: Map<string, PieceCode>, animate: boolean, full: boolean) {
    const ms = this.cfg.animation;
    if (full) {
      this.pieceLayer.innerHTML = '';
      this.pieces.clear();
      for (const [k, p] of next) this.pieces.set(k, this.makePiece(p, k));
      this.placement = new Map(next);
      return;
    }
    const oldPieces = this.pieces;
    const oldPlacement = this.placement;
    const newPieces = new Map<string, HTMLDivElement>();
    const used = new Set<string>();
    const need: [string, PieceCode][] = [];
    // 1) peças que não se mexeram
    for (const [k, p] of next) {
      if (oldPlacement.get(k) === p && oldPieces.get(k)) {
        newPieces.set(k, oldPieces.get(k)!);
        used.add(k);
      } else need.push([k, p]);
    }
    // 2) peças que se moveram: procura a mais próxima do mesmo tipo que ficou livre
    const fresh: [string, PieceCode][] = [];
    for (const [k, p] of need) {
      let best: string | null = null;
      let bestD = 99;
      const [fx, fy] = keyToFR(k);
      for (const [ok, op] of oldPlacement) {
        if (op !== p || used.has(ok) || next.get(ok) === op) continue;
        const [ox, oy] = keyToFR(ok);
        const d = Math.hypot(fx - ox, fy - oy);
        if (d < bestD) {
          bestD = d;
          best = ok;
        }
      }
      if (best && oldPieces.get(best)) {
        const el = oldPieces.get(best)!;
        used.add(best);
        newPieces.set(k, el);
        if (animate) {
          el.style.transition = `transform ${ms}ms cubic-bezier(.25,.6,.35,1)`;
          el.classList.add('cb-anim');
          this.place(el, k);
          window.setTimeout(() => {
            el.style.transition = '';
            el.classList.remove('cb-anim');
          }, ms + 30);
        } else this.place(el, k);
      } else fresh.push([k, p]);
    }
    // 3) peças capturadas somem (depois da animação, como no Chess.com)
    for (const [ok, el] of oldPieces) {
      if (!used.has(ok)) {
        if (animate) {
          el.classList.add('cb-captured');
          window.setTimeout(() => el.remove(), ms * 0.75);
        } else el.remove();
      }
    }
    // 4) peças novas (promoção, posição nova)
    for (const [k, p] of fresh) newPieces.set(k, this.makePiece(p, k));
    this.pieces = newPieces;
    this.placement = new Map(next);
  }

  // ---------- destaques ----------
  private sqDiv(k: string, cls: string, color?: string) {
    const d = document.createElement('div');
    d.className = cls;
    this.place(d, k);
    if (color) d.style.background = color;
    return d;
  }

  private renderHighlights() {
    const layer = this.hlLayer;
    layer.innerHTML = '';
    const c = this.cfg;
    const add = new Map<string, string>();
    if (c.lastMove) {
      for (const k of c.lastMove) if (isKey(k)) add.set(k, 'cb-hl');
    }
    if (this.selected) add.set(this.selected, 'cb-hl');
    for (const [k, cls] of add) layer.appendChild(this.sqDiv(k, cls));
    if (c.check && isKey(c.check)) layer.appendChild(this.sqDiv(c.check, 'cb-check'));
    // casas marcadas (auto + usuário)
    for (const s of [...c.shapes, ...this.userShapes]) {
      if (!s.dest && isKey(s.orig)) layer.appendChild(this.sqDiv(s.orig, 'cb-mark', SQUARE_COLORS[s.brush ?? 'red']));
    }
  }

  private renderHints() {
    const layer = this.hintLayer;
    layer.innerHTML = '';
    if (!this.selected || !this.cfg.showDests) return;
    const dests = this.cfg.dests.get(this.selected) ?? [];
    for (const d of dests) {
      const occupied = this.placement.has(d);
      layer.appendChild(this.sqDiv(d, occupied ? 'cb-hint cb-hint-capture' : 'cb-hint'));
    }
  }

  private renderShapes() {
    const all = [...this.cfg.shapes, ...this.userShapes];
    if (this.drawing && this.drawing.dest !== this.drawing.orig)
      all.push({ orig: this.drawing.orig, dest: this.drawing.dest, brush: this.drawing.brush });
    let html = '';
    for (const s of all) {
      if (!s.dest || !isKey(s.orig) || !isKey(s.dest) || s.orig === s.dest) continue;
      const [x0, y0] = this.view(s.orig);
      const [x1, y1] = this.view(s.dest);
      const poly = arrowPolygon(arrowPoints(x0, y0, x1, y1));
      html += `<path d="${polygonToPath(poly)}" fill="${ARROW_COLORS[s.brush ?? 'orange']}"/>`;
    }
    this.arrowSvg.innerHTML = html;
    // casas marcadas pelo usuário são redesenhadas nos destaques
    this.renderHighlightsOnlyMarks();
  }

  private renderHighlightsOnlyMarks() {
    // mantém simples: refaz todos os destaques (barato)
    const layer = this.hlLayer;
    layer.querySelectorAll('.cb-mark').forEach((n) => n.remove());
    for (const s of [...this.cfg.shapes, ...this.userShapes]) {
      if (!s.dest && isKey(s.orig)) layer.appendChild(this.sqDiv(s.orig, 'cb-mark', SQUARE_COLORS[s.brush ?? 'red']));
    }
  }

  private renderBadges() {
    const layer = this.badgeLayer;
    layer.innerHTML = '';
    for (const b of this.cfg.badges) {
      if (!isKey(b.square)) continue;
      const [x, y] = this.view(b.square);
      const size = 0.44;
      const cx = Math.min(8 - size / 2, x + 0.9);
      const cy = Math.max(size / 2, y + 0.1);
      const d = document.createElement('div');
      d.className = 'cb-badge';
      d.style.left = `${((cx - size / 2) / 8) * 100}%`;
      d.style.top = `${((cy - size / 2) / 8) * 100}%`;
      d.style.width = `${(size / 8) * 100}%`;
      d.style.height = `${(size / 8) * 100}%`;
      d.innerHTML = badgeSvg(b.kind);
      layer.appendChild(d);
    }
  }

  // ---------- interação ----------
  private canMove(p: PieceCode) {
    const m = this.cfg.movable;
    if (!m) return false;
    if (m === 'both') return true;
    return (m === 'white' && p[0] === 'w') || (m === 'black' && p[0] === 'b');
  }

  private select(k: string | null) {
    this.selected = k;
    this.renderHighlights();
    this.renderHints();
  }

  private brushFor(e: PointerEvent): [Brush, Brush] {
    if (e.shiftKey) return ['green', 'green'];
    if (e.ctrlKey || e.metaKey) return ['blue', 'blue'];
    if (e.altKey) return ['yellow', 'yellow'];
    return ['orange', 'red'];
  }

  private onPointerDown = (e: PointerEvent) => {
    if (this.promoting) return;
    const key = this.keyAt(e.clientX, e.clientY);
    if (!key) return;
    const isRight = e.button === 2;
    const drawTouch = this.cfg.drawMode && e.button === 0;
    if (isRight || drawTouch) {
      e.preventDefault();
      const [brush, squareBrush] = drawTouch ? [this.cfg.drawBrush, this.cfg.drawBrush] : this.brushFor(e);
      this.drawing = { orig: key, dest: key, brush, squareBrush, pointerId: e.pointerId };
      try {
        this.el.setPointerCapture(e.pointerId);
      } catch {}
      return;
    }
    if (e.button !== 0) return;
    // clique esquerdo apaga setas e marcações do usuário (como no Chess.com)
    if (this.userShapes.length) this.clearUserShapes();

    const piece = this.placement.get(key);
    const sel = this.selected;
    if (sel && sel !== key) {
      const dests = this.cfg.dests.get(sel) ?? [];
      const ownPiece = piece && this.canMove(piece) && piece[0] === this.placement.get(sel)?.[0];
      if (dests.includes(key) && !ownPiece) {
        e.preventDefault();
        this.userMove(sel, key, true);
        return;
      }
    }
    if (piece && this.canMove(piece)) {
      e.preventDefault();
      const el = this.pieces.get(key);
      if (!el) return;
      const wasSelected = sel === key;
      if (!wasSelected) this.select(key);
      const touch = e.pointerType === 'touch' || e.pointerType === 'pen';
      this.drag = {
        orig: key,
        el,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        started: false,
        wasSelected,
        touch,
      };
      try {
        this.el.setPointerCapture(e.pointerId);
      } catch {}
      // no mouse a peça "pula" para o cursor imediatamente (Chess.com)
      if (!touch) this.startDrag(e);
      return;
    }
    if (sel) this.select(null);
  };

  private startDrag(e: PointerEvent) {
    const d = this.drag;
    if (!d) return;
    d.started = true;
    d.el.classList.add('cb-dragging');
    if (d.touch) d.el.classList.add('cb-dragging-touch');
    d.el.style.transition = '';
    this.moveDragged(e);
  }

  private moveDragged(e: PointerEvent) {
    const d = this.drag;
    if (!d) return;
    const b = this.el.getBoundingClientRect();
    const sq = b.width / 8;
    const x = e.clientX - b.left - sq / 2;
    const y = e.clientY - b.top - sq / 2;
    // no toque a peça cresce e sobe um pouco, para não ficar escondida pelo dedo
    d.el.style.transform = d.touch
      ? `translate(${x}px, ${y - sq * 0.55}px) scale(1.5)`
      : `translate(${x}px, ${y}px)`;
    const k = this.keyAt(e.clientX, e.clientY);
    if (k) {
      this.hoverEl.style.display = '';
      this.place(this.hoverEl, k);
    } else this.hoverEl.style.display = 'none';
  }

  private onPointerMove = (e: PointerEvent) => {
    if (this.drawing && e.pointerId === this.drawing.pointerId) {
      const k = this.keyAt(e.clientX, e.clientY);
      if (k && k !== this.drawing.dest) {
        this.drawing.dest = k;
        this.renderShapes();
      }
      return;
    }
    const d = this.drag;
    if (!d || e.pointerId !== d.pointerId) return;
    if (!d.started) {
      if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 4) this.startDrag(e);
      else return;
    }
    this.moveDragged(e);
  };

  private onPointerUp = (e: PointerEvent) => {
    if (this.drawing && e.pointerId === this.drawing.pointerId) {
      const dr = this.drawing;
      this.drawing = null;
      const k = this.keyAt(e.clientX, e.clientY) ?? dr.dest;
      if (k === dr.orig) this.toggleShape({ orig: dr.orig, brush: dr.squareBrush });
      else this.toggleShape({ orig: dr.orig, dest: k, brush: dr.brush });
      return;
    }
    const d = this.drag;
    if (!d || e.pointerId !== d.pointerId) return;
    this.drag = null;
    this.hoverEl.style.display = 'none';
    d.el.classList.remove('cb-dragging', 'cb-dragging-touch');
    if (!d.started) {
      // foi só um clique: clicar de novo na peça selecionada desmarca
      if (d.wasSelected) this.select(null);
      return;
    }
    const k = this.keyAt(e.clientX, e.clientY);
    const dests = this.cfg.dests.get(d.orig) ?? [];
    if (k && k !== d.orig && dests.includes(k)) {
      this.userMove(d.orig, k, false);
      return;
    }
    // volta para a casa de origem
    d.el.style.transition = `transform ${Math.min(120, this.cfg.animation)}ms ease-out`;
    this.place(d.el, d.orig);
    window.setTimeout(() => (d.el.style.transition = ''), 140);
    if (k === d.orig) {
      if (d.wasSelected) this.select(null);
    } else this.select(null);
  };

  private onPointerCancel = () => {
    this.cancelDrag();
    if (this.drawing) {
      this.drawing = null;
      this.renderShapes();
    }
  };

  private cancelDrag() {
    const d = this.drag;
    if (!d) return;
    this.drag = null;
    this.hoverEl.style.display = 'none';
    d.el.classList.remove('cb-dragging', 'cb-dragging-touch');
    if (this.pieces.get(d.orig) === d.el) this.place(d.el, d.orig);
  }

  private toggleShape(s: Shape) {
    const same = (a: Shape) => a.orig === s.orig && (a.dest ?? '') === (s.dest ?? '');
    const existing = this.userShapes.find(same);
    if (existing) {
      this.userShapes = this.userShapes.filter((a) => !same(a));
      if (existing.brush !== s.brush) this.userShapes.push(s);
    } else this.userShapes.push(s);
    this.renderShapes();
    this.cfg.onUserShapes?.(this.userShapes.slice());
  }

  /** Executa visualmente o lance do usuário e avisa o "dono" do tabuleiro. */
  private async userMove(orig: string, dest: string, animate: boolean) {
    const piece = this.placement.get(orig);
    if (!piece) return;
    const el = this.pieces.get(orig)!;
    const [, destRank] = keyToFR(dest);
    const isPromotion = piece[1] === 'P' && ((piece[0] === 'w' && destRank === 7) || (piece[0] === 'b' && destRank === 0));
    // atualização otimista: a peça vai para a casa de destino
    const captured = this.pieces.get(dest);
    if (captured && captured !== el) {
      if (animate) {
        captured.classList.add('cb-captured');
        window.setTimeout(() => captured.remove(), this.cfg.animation * 0.75);
      } else captured.remove();
    }
    this.pieces.delete(orig);
    this.pieces.set(dest, el);
    this.placement.delete(orig);
    this.placement.set(dest, piece);
    if (animate) {
      el.style.transition = `transform ${this.cfg.animation}ms cubic-bezier(.25,.6,.35,1)`;
      window.setTimeout(() => (el.style.transition = ''), this.cfg.animation + 30);
    } else el.style.transition = '';
    this.place(el, dest);
    this.selected = null;
    this.cfg.lastMove = [orig, dest];
    this.renderHighlights();
    this.renderHints();

    let promo: Promo | undefined;
    if (isPromotion) {
      if (this.cfg.autoQueen) promo = 'q';
      else {
        const choice = await this.askPromotion(dest, piece[0] as 'w' | 'b');
        if (!choice) {
          // cancelou: devolve a peça
          this.pieces.delete(dest);
          this.placement.delete(dest);
          this.pieces.set(orig, el);
          this.placement.set(orig, piece);
          this.place(el, orig);
          if (captured && captured !== el) {
            // recria a peça capturada (cancelamento)
            const cp = captured.dataset.piece as PieceCode;
            this.pieces.set(dest, this.makePiece(cp, dest));
            this.placement.set(dest, cp);
          }
          this.cfg.lastMove = null;
          this.renderHighlights();
          return;
        }
        promo = choice;
      }
      el.className = `cb-piece pc ${piece[0]}${promo.toUpperCase()}`;
      el.dataset.piece = `${piece[0]}${promo.toUpperCase()}`;
      this.placement.set(dest, `${piece[0]}${promo.toUpperCase()}` as PieceCode);
    }
    this.cfg.onMove?.(orig, dest, promo);
  }

  private askPromotion(dest: string, color: 'w' | 'b'): Promise<Promo | null> {
    this.promoting = true;
    return new Promise((resolve) => {
      const layer = this.promoLayer;
      const [x, y] = this.view(dest);
      const top = y === 0;
      const order: Promo[] = ['q', 'n', 'r', 'b'];
      const col = document.createElement('div');
      col.className = 'cb-promo';
      col.style.left = `${x * 12.5}%`;
      col.style.top = top ? '0' : `${(8 - 4.5) * 12.5}%`;
      const items = top ? order : [...order].reverse();
      const close = document.createElement('button');
      close.className = 'cb-promo-close';
      close.type = 'button';
      close.innerHTML = '&times;';
      // ignora o "clique fantasma" do mesmo toque que abriu a janela
      const openedAt = performance.now();
      const fresh = () => performance.now() - openedAt < 350;
      const finish = (v: Promo | null) => {
        layer.innerHTML = '';
        layer.classList.remove('open');
        this.promoting = false;
        resolve(v);
      };
      close.onclick = (ev) => {
        ev.stopPropagation();
        if (fresh()) return;
        finish(null);
      };
      if (!top) col.appendChild(close);
      for (const p of items) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `cb-promo-piece`;
        const inner = document.createElement('div');
        inner.className = `cb-promo-img pc ${color}${p.toUpperCase()}`;
        b.appendChild(inner);
        b.onclick = (ev) => {
          ev.stopPropagation();
          if (fresh()) return;
          finish(p);
        };
        col.appendChild(b);
      }
      if (top) col.appendChild(close);
      layer.innerHTML = '';
      layer.appendChild(col);
      layer.classList.add('open');
      layer.onpointerdown = (ev) => {
        if (ev.target === layer && !fresh()) {
          ev.stopPropagation();
          finish(null);
        }
      };
    });
  }
}
