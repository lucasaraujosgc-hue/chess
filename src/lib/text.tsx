import { Fragment, type ReactNode } from 'react';
import wK from '../board/pieces/wK.svg';
import wQ from '../board/pieces/wQ.svg';
import wR from '../board/pieces/wR.svg';
import wB from '../board/pieces/wB.svg';
import wN from '../board/pieces/wN.svg';

const FIG: Record<string, string> = { K: wK, Q: wQ, R: wR, B: wB, N: wN };

/** Mostra um lance em notação com figura (♘f3), como no Chess.com. */
export function FigMove({ san: raw, className }: { san: string; className?: string }) {
  // "...Nf6" (lance das pretas) e manobras como "Nbd2–f1–g3"
  const dots = raw.startsWith('...') ? '…' : '';
  const san = dots ? raw.slice(3) : raw;
  if (dots) return (
    <span className={'fig-move ' + (className ?? '')}>
      {dots}
      <FigMove san={san} />
    </span>
  );
  const m = /^([KQRBN])(.*)$/.exec(san);
  const promo = /=([QRBN])/.exec(san);
  if (!m && !promo) return <span className={'fig-move ' + (className ?? '')}>{san}</span>;
  if (m) {
    const rest = m[2];
    return (
      <span className={'fig-move ' + (className ?? '')}>
        <i className="fig" style={{ maskImage: `url("${FIG[m[1]]}")`, WebkitMaskImage: `url("${FIG[m[1]]}")` }} />
        {rest}
      </span>
    );
  }
  const [before] = san.split('=');
  const after = san.slice(san.indexOf('=') + 2);
  return (
    <span className={'fig-move ' + (className ?? '')}>
      {before}=
      <i className="fig" style={{ maskImage: `url("${FIG[promo![1]]}")`, WebkitMaskImage: `url("${FIG[promo![1]]}")` }} />
      {after}
    </span>
  );
}

/** Ícone de peça (para listas e avatares). */
export function PieceIcon({ piece, size = 36 }: { piece: string; size?: number }) {
  return <i className={`pc ${piece}`} style={{ width: size, height: size, display: 'inline-block', backgroundSize: 'contain' }} />;
}

// Markdown mínimo: **negrito**, *itálico*, {SAN}, [texto](#/link)
function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\{[^}]+\}|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const k = `${keyBase}-${i++}`;
    if (tok.startsWith('**')) out.push(<strong key={k}>{inline(tok.slice(2, -2), k)}</strong>);
    else if (tok.startsWith('*')) out.push(<em key={k}>{inline(tok.slice(1, -1), k)}</em>);
    else if (tok.startsWith('{')) {
      // {1.e4 e5 2.Nf3} -> vários lances
      const parts = tok.slice(1, -1).split(/\s+/);
      out.push(
        <span key={k}>
          {parts.map((p, j) => {
            const num = /^(\d+\.(?:\.\.)?)(.*)$/.exec(p);
            return (
              <Fragment key={j}>
                {j > 0 ? ' ' : ''}
                {num ? num[1] : ''}
                {num ? num[2] && <FigMove san={num[2]} /> : <FigMove san={p} />}
              </Fragment>
            );
          })}
        </span>,
      );
    } else {
      const lm = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok)!;
      out.push(
        <a key={k} href={lm[2]} style={{ textDecoration: 'underline', fontWeight: 700 }}>
          {lm[1]}
        </a>,
      );
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function RichText({ text }: { text: string }) {
  const blocks = text.trim().split(/\n\s*\n/);
  const isItem = (l: string) => /^\s*[-•]\s+/.test(l);
  return (
    <>
      {blocks.map((b, i) => {
        // dentro de um bloco, linhas "- " viram lista e as demais viram parágrafo
        const lines = b.split('\n');
        const groups: { list: boolean; lines: string[] }[] = [];
        for (const l of lines) {
          const list = isItem(l);
          const g = groups[groups.length - 1];
          if (g && g.list === list) g.lines.push(l);
          else groups.push({ list, lines: [l] });
        }
        return (
          <Fragment key={i}>
            {groups.map((g, gi) =>
              g.list ? (
                <ul key={gi}>
                  {g.lines.map((l, j) => (
                    <li key={j}>{inline(l.replace(/^\s*[-•]\s+/, ''), `${i}-${gi}-${j}`)}</li>
                  ))}
                </ul>
              ) : (
                <p key={gi}>
                  {g.lines.map((l, j) => (
                    <Fragment key={j}>
                      {j > 0 && <br />}
                      {inline(l, `${i}-${gi}-${j}`)}
                    </Fragment>
                  ))}
                </p>
              ),
            )}
          </Fragment>
        );
      })}
    </>
  );
}

/** Converte especificações 'e2e4:g' / 'd5' em formas do tabuleiro. */
import type { Shape, Brush } from '../board/Board';
const BRUSH: Record<string, Brush> = { o: 'orange', g: 'green', r: 'red', b: 'blue', y: 'yellow' };
export function parseShapes(specs: string[] | undefined): Shape[] {
  if (!specs) return [];
  const out: Shape[] = [];
  for (const s of specs) {
    const [sq, c] = s.split(':');
    if (/^[a-h][1-8][a-h][1-8]$/.test(sq)) out.push({ orig: sq.slice(0, 2), dest: sq.slice(2, 4), brush: BRUSH[c ?? 'o'] ?? 'orange' });
    else if (/^[a-h][1-8]$/.test(sq)) out.push({ orig: sq, brush: BRUSH[c ?? 'r'] ?? 'red' });
  }
  return out;
}
