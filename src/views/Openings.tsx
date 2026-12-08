import { useEffect, useMemo, useState } from 'react';
import { LESSONS } from '../content';
import { SCHOOL_NAMES, type Lesson, type School } from '../content/types';
import { useProgress, updateProgress } from '../lib/store';
import { navigate } from '../lib/router';
import { loadOpenings, allOpenings, translateOpening, type OpeningEntry } from '../chess/openings';
import { PieceIcon } from '../lib/text';
import { IconBook, IconSearch } from '../components/Icons';

const SCHOOLS: School[] = ['classica', 'hipermoderna', 'sovietica'];

export default function Openings() {
  const p = useProgress((s) => s);
  const white = LESSONS.filter((l) => (l.kind === 'abertura' || l.kind === 'defesa') && l.side === 'w');
  const black = LESSONS.filter((l) => (l.kind === 'abertura' || l.kind === 'defesa') && l.side === 'b');
  const isE4 = (l: Lesson) => (l.lines?.[0]?.moves ?? l.subtitle ?? '').trim().startsWith('1.e4');
  const vsE4 = black.filter(isE4);
  const vsD4 = black.filter((l) => !vsE4.includes(l));
  const s = p.settings;
  const setRep = (k: 'repWhite' | 'repBlackE4' | 'repBlackD4', v: string) =>
    updateProgress((d) => {
      d.settings[k] = v;
      d.settings.at = Date.now();
    });
  const totalLines = LESSONS.reduce((a, l) => a + (l.lines?.length ?? 0), 0);

  return (
    <div style={{ maxWidth: 980 }}>
      <div className="page-title">
        <h1>Aberturas e defesas</h1>
        <span className="spacer" />
        <button className="btn btn-small" onClick={() => navigate('/explorador')}>
          <IconSearch width={18} height={18} /> Explorador
        </button>
        <button className="btn btn-small btn-primary" style={{ fontSize: '0.9rem', padding: '8px 14px' }} onClick={() => navigate('/treino')}>
          <IconBook width={18} height={18} /> Treinar
        </button>
      </div>

      <div className="card">
        <h3>Seu repertório</h3>
        <p className="small text-2">
          Escolha uma abertura de brancas e uma defesa contra cada primeiro lance. O treino diário dá prioridade a essas linhas. ({totalLines}{' '}
          linhas disponíveis no total.)
        </p>
        <div className="grid grid-3">
          <RepSelect label="De brancas (1.e4 / 1.d4…)" value={s.repWhite} options={white} onChange={(v) => setRep('repWhite', v)} />
          <RepSelect label="De pretas contra 1.e4" value={s.repBlackE4} options={vsE4} onChange={(v) => setRep('repBlackE4', v)} />
          <RepSelect label="De pretas contra 1.d4" value={s.repBlackD4} options={vsD4} onChange={(v) => setRep('repBlackD4', v)} />
        </div>
      </div>

      <div className="section-title">Aberturas de brancas</div>
      <LessonGroups lessons={white} />
      <div className="section-title">Defesas de pretas</div>
      <LessonGroups lessons={black} />

      <div className="section-title">Enciclopédia de aberturas</div>
      <Encyclopedia />
    </div>
  );
}

function RepSelect({ label, value, options, onChange }: { label: string; value: string; options: Lesson[]; onChange: (v: string) => void }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((l) => (
          <option key={l.id} value={l.id}>
            {l.title}
          </option>
        ))}
      </select>
    </label>
  );
}

function LessonGroups({ lessons }: { lessons: Lesson[] }) {
  const p = useProgress((s) => s);
  return (
    <>
      {SCHOOLS.map((sc) => {
        const ls = lessons.filter((l) => l.school === sc);
        if (!ls.length) return null;
        return (
          <div key={sc} style={{ marginBottom: 12 }}>
            <div className="small bold" style={{ margin: '4px 0 6px', color: `var(--${sc})` }}>
              {SCHOOL_NAMES[sc]}
            </div>
            <div className="grid" style={{ gap: 6, gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))' }}>
              {ls.map((l) => {
                const done = p.lessons[l.id]?.done;
                return (
                  <div key={l.id} className="list-item" style={{ marginTop: 0 }} onClick={() => navigate(`/licao/${l.id}`)}>
                    <div className="li-icon">
                      <PieceIcon piece={l.side === 'b' ? 'bN' : 'wN'} size={34} />
                    </div>
                    <div className="li-body">
                      <div className="li-title">{l.title}</div>
                      <div className="li-sub">
                        {l.eco ? `${l.eco} · ` : ''}
                        {l.subtitle ?? l.summary}
                      </div>
                    </div>
                    {l.lines?.length ? (
                      <button
                        className="btn btn-small"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/treino?licao=${l.id}`);
                        }}
                        title="Treinar as linhas desta abertura"
                      >
                        Treinar
                      </button>
                    ) : null}
                    <span className={'check-dot' + (done ? ' done' : '')} />
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </>
  );
}

function Encyclopedia() {
  const [q, setQ] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void loadOpenings().then(() => setReady(true));
  }, []);
  const results = useMemo(() => {
    if (!ready || q.trim().length < 2) return [] as OpeningEntry[];
    const t = q.trim().toLowerCase();
    return allOpenings()
      .filter((o) => o.eco.toLowerCase() === t || o.name.toLowerCase().includes(t) || translateOpening(o.name).toLowerCase().includes(t))
      .slice(0, 60);
  }, [q, ready]);
  return (
    <div className="card">
      <p className="small text-2" style={{ marginTop: 0 }}>
        Busque entre ~3.900 aberturas e variantes com nome e código ECO (base aberta do Lichess). Ex.: "siciliana", "najdorf", "gambito",
        "C42", "dragão".
      </p>
      <input type="text" placeholder="Nome da abertura, variante ou ECO…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="mt">
        {results.map((o, i) => (
          <div
            key={i}
            className="row"
            style={{ padding: '8px 4px', borderBottom: '1px solid #34322f', cursor: 'pointer', alignItems: 'flex-start' }}
            onClick={() => navigate(`/explorador?lances=${encodeURIComponent(o.moves.join(' '))}`)}
          >
            <span className="pill" style={{ minWidth: 44, justifyContent: 'center' }}>
              {o.eco}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="bold small">{translateOpening(o.name)}</div>
              <div className="tiny muted">{o.name}</div>
              <div className="tiny text-2">{formatLine(o.moves)}</div>
            </div>
          </div>
        ))}
        {q.trim().length >= 2 && ready && !results.length && <div className="muted small">Nada encontrado.</div>}
      </div>
    </div>
  );
}

export function formatLine(moves: string[]) {
  return moves.map((m, i) => (i % 2 === 0 ? `${i / 2 + 1}.${m}` : m)).join(' ');
}
