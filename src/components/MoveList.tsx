import { useEffect, useRef } from 'react';
import { FigMove } from '../lib/text';

/** Lista de lances em duas colunas (como no Chess.com). ply: 0 = antes do 1º lance. */
export function MoveList({
  sans,
  ply,
  onSelect,
  startBlack = false,
  startNumber = 1,
  marks,
}: {
  sans: string[];
  ply: number;
  onSelect: (ply: number) => void;
  startBlack?: boolean;
  startNumber?: number;
  marks?: Record<number, string>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // rola só a caixa da lista de lances, nunca a página
    // (no celular, rolar a página tirava o tabuleiro da tela a cada lance)
    const el = ref.current?.querySelector('.mv.cur') as HTMLElement | null;
    if (!el) return;
    let box = ref.current?.parentElement ?? null;
    while (box && box !== document.body) {
      const oy = getComputedStyle(box).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && box.scrollHeight > box.clientHeight) break;
      box = box.parentElement;
    }
    if (!box || box === document.body) return;
    const b = box.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.top < b.top) box.scrollTop -= b.top - r.top;
    else if (r.bottom > b.bottom) box.scrollTop += r.bottom - b.bottom;
  }, [ply]);
  const rows: { num: number; w?: number; b?: number }[] = [];
  let i = 0;
  let num = startNumber;
  if (startBlack && sans.length) {
    rows.push({ num, b: 0 });
    i = 1;
    num++;
  }
  for (; i < sans.length; i += 2) {
    rows.push({ num, w: i, b: i + 1 < sans.length ? i + 1 : undefined });
    num++;
  }
  const cell = (idx: number | undefined) => {
    if (idx === undefined) return <span className="mv empty" />;
    return (
      <span className={'mv' + (idx + 1 === ply ? ' cur' : '')} onClick={() => onSelect(idx + 1)}>
        <FigMove san={sans[idx]} />
        {marks?.[idx + 1] && <span style={{ marginLeft: 4, color: 'var(--yellow)' }}>{marks[idx + 1]}</span>}
      </span>
    );
  };
  return (
    <div className="moves" ref={ref}>
      {rows.map((r, k) => (
        <div key={k} style={{ display: 'contents' }}>
          <span className={'mn' + (k % 2 ? ' row-alt' : '')}>{r.num}.</span>
          {r.w === undefined ? <span className="mv empty">…</span> : cell(r.w)}
          {cell(r.b)}
        </div>
      ))}
    </div>
  );
}
