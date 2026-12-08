import { useState } from 'react';
import { PLAN, planItemHref, planItemTitle } from '../content';
import { SCHOOL_NAMES } from '../content/types';
import { useProgress } from '../lib/store';
import { itemDone, currentDay } from '../lib/trail';
import { navigate } from '../lib/router';
import { IconPlan, IconTrophy, IconPuzzle, IconBook } from '../components/Icons';
import { Trail } from '../components/Trail';

const VIEW_KEY = 'academia.trilha.vista';

export default function Plan() {
  const [view, setView] = useState<'trilha' | 'lista'>(() => {
    try {
      return localStorage.getItem(VIEW_KEY) === 'lista' ? 'lista' : 'trilha';
    } catch {
      return 'trilha';
    }
  });
  const choose = (v: 'trilha' | 'lista') => {
    setView(v);
    try {
      localStorage.setItem(VIEW_KEY, v);
    } catch {
      /* armazenamento indisponível */
    }
  };
  return (
    <div style={{ maxWidth: 920 }}>
      <div className="page-title" style={{ flexWrap: 'wrap', gap: 10 }}>
        <h1 style={{ flex: 1 }}>Trilha de estudos</h1>
        <div className="seg-toggle" role="tablist">
          <button className={view === 'trilha' ? 'on' : ''} onClick={() => choose('trilha')}>
            Trilha
          </button>
          <button className={view === 'lista' ? 'on' : ''} onClick={() => choose('lista')}>
            Lista
          </button>
        </div>
      </div>
      <p className="text-2" style={{ marginTop: 0 }}>
        Siga o caminho: os <b>Fundamentos</b> e as três grandes escolas do xadrez — <b>Clássica</b>, <b>Hipermoderna</b> e <b>Soviética</b>.
        Cada parada é um dia de estudo (15 a 40 minutos). Toque em <b>Iniciar</b> no ponto onde você está, ou em qualquer parada para ver o que
        tem nela.
      </p>
      {view === 'trilha' ? <Trail autoScroll /> : <PlanList />}
    </div>
  );
}

function PlanList() {
  const p = useProgress((s) => s);
  const cur = currentDay(p);
  let dayCounter = 0;
  return (
    <>
      {PLAN.map((m) => (
        <section key={m.id} className="mt">
          <div className={'school-banner ' + m.school}>
            <div className="row">
              <span className={'pill ' + m.school}>{SCHOOL_NAMES[m.school]}</span>
            </div>
            <h2 style={{ margin: '8px 0 2px' }}>{m.title}</h2>
            <div className="small text-2 bold">{m.subtitle}</div>
            <p className="small text-2" style={{ margin: '8px 0 0' }}>
              {m.intro}
            </p>
          </div>
          {m.days.map((d, di) => {
            dayCounter++;
            const isCur = cur && cur.module.id === m.id && cur.index === di;
            const main = d.items.filter((it) => it.type === 'lesson' || it.type === 'game');
            const allDone = main.every((it) => itemDone(p, it));
            return (
              <div key={di} className="card" style={{ marginTop: 6, outline: isCur ? '2px solid var(--green)' : undefined }}>
                <div className="row" style={{ marginBottom: 6 }}>
                  <span className={'check-dot' + (allDone ? ' done' : '')} />
                  <b>
                    Dia {dayCounter} · {d.title}
                  </b>
                  {isCur && <span className="pill done">próximo</span>}
                </div>
                {d.items.map((it, ii) => (
                  <div
                    key={ii}
                    className="row"
                    style={{ padding: '6px 0 6px 32px', cursor: 'pointer' }}
                    onClick={() => navigate(planItemHref(it))}
                  >
                    <span style={{ color: itemDone(p, it) ? 'var(--green-2)' : 'var(--muted)', display: 'flex' }}>
                      {it.type === 'lesson' ? (
                        <IconPlan width={18} height={18} />
                      ) : it.type === 'game' ? (
                        <IconTrophy width={18} height={18} />
                      ) : it.type === 'drill' ? (
                        <IconBook width={18} height={18} />
                      ) : (
                        <IconPuzzle width={18} height={18} />
                      )}
                    </span>
                    <span className={itemDone(p, it) ? 'muted' : ''} style={{ textDecoration: itemDone(p, it) ? 'line-through' : undefined }}>
                      {it.type === 'game' ? 'Partida: ' : ''}
                      {planItemTitle(it)}
                    </span>
                  </div>
                ))}
              </div>
            );
          })}
        </section>
      ))}
    </>
  );
}
