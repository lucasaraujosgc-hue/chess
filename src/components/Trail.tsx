// Trilha ilustrada: o plano de estudos como um caminho de dias, no estilo dos apps de curso.
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { planItemHref, planItemTitle } from '../content';
import type { PlanItem, PlanModule } from '../content/types';
import { SCHOOL_NAMES } from '../content/types';
import { useProgress } from '../lib/store';
import type { Progress } from '../lib/progress-model';
import { TRAIL, TOTAL_DAYS, KIND_LABEL, currentTrailDay, dayDone, dayKind, itemDone, nextStep, type NodeKind, type TrailDay } from '../lib/trail';
import { navigate } from '../lib/router';
import { PieceIcon } from '../lib/text';
import { IconBook, IconCheck, IconPlan, IconPuzzle, IconRight, IconTrophy, IconX } from './Icons';
import { Medal, SCHOOL_COLOR, SCHOOL_DECOS, SCHOOL_PIECE, SCHOOL_SCENE, SCHOOL_SHADOW, TrophyScene } from './Illustrations';

const ROW = 112; // distância vertical entre os dias
const PAD = 62; // espaço acima do primeiro e abaixo do último nó
const AMP = 24; // amplitude do zigue-zague, em % da largura
const SNAKE = [-1, -0.35, 0.35, 1, 0.35, -0.35];
const MEDAL_GAP = 140;

const xOf = (i: number) => 50 + SNAKE[i % SNAKE.length] * AMP;

const schoolVars = (m: PlanModule) => ({ '--sc': SCHOOL_COLOR[m.school], '--sc-sh': SCHOOL_SHADOW[m.school] }) as CSSProperties;

type Open = { kind: 'day'; i: number } | { kind: 'medal'; id: string } | null;

export function Trail({
  from = 0,
  to = TOTAL_DAYS - 1,
  banners = true,
  autoScroll = false,
}: {
  from?: number;
  to?: number;
  /** faixas ilustradas no começo de cada módulo (desligado na minitrilha da tela Hoje) */
  banners?: boolean;
  /** rola a página até o dia atual */
  autoScroll?: boolean;
}) {
  const p = useProgress((s) => s);
  const cur = currentTrailDay(p);
  const [open, setOpen] = useState<Open>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!autoScroll) return;
    const t = window.setTimeout(() => root.current?.querySelector('.t-node.current')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 120);
    return () => clearTimeout(t);
  }, [autoScroll]);

  // fecha o balão ao tocar fora
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      if (!el.closest('.t-pop') && !el.closest('.t-node') && !el.closest('.t-landmark')) setOpen(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const days = TRAIL.slice(from, to + 1);
  const groups: TrailDay[][] = [];
  for (const d of days) {
    const g = groups[groups.length - 1];
    if (g && g[0].module.id === d.module.id) g.push(d);
    else groups.push([d]);
  }

  return (
    <div className={'trail' + (banners ? '' : ' t-window')} ref={root}>
      {groups.map((g) => {
        const m = g[0].module;
        const first = g[0].dayIndex === 0;
        const last = g[g.length - 1].dayIndex === m.days.length - 1;
        return (
          <Fragment key={m.id + g[0].i}>
            {banners && first ? <ModuleBanner module={m} p={p} /> : !banners && first && <ModuleTag module={m} />}
            <Segment days={g} medal={last} p={p} cur={cur} open={open} setOpen={setOpen} decos={banners} />
          </Fragment>
        );
      })}
      {banners && to === TOTAL_DAYS - 1 && (
        <div className="t-end">
          <TrophyScene className="t-end-art" />
          <h3>{cur ? 'Formatura' : 'Trilha concluída!'}</h3>
          <p className="small text-2">
            {cur
              ? 'No fim da trilha você terá passado pelas três escolas. Daí em diante: puzzles, revisões e as suas partidas.'
              : 'Você passou pelas três escolas. Continue com puzzles, revisões e analisando as suas partidas.'}
          </p>
        </div>
      )}
    </div>
  );
}

function ModuleBanner({ module: m, p }: { module: PlanModule; p: Progress }) {
  const ds = TRAIL.filter((d) => d.module.id === m.id);
  const done = ds.filter((d) => dayDone(p, d)).length;
  const [label, name] = m.title.split(' — ');
  const Scene = SCHOOL_SCENE[m.school];
  return (
    <div className="t-banner" style={schoolVars(m)}>
      <div className="t-banner-text">
        <div className="t-banner-k">{label}</div>
        <h2>{name ?? m.title}</h2>
        <div className="small text-2">{m.subtitle}</div>
        <div className="t-banner-prog">
          <div className="progress-bar">
            <div style={{ width: `${(done / ds.length) * 100}%`, background: 'var(--sc)' }} />
          </div>
          <span className="tiny text-2">
            {done}/{ds.length} dias
          </span>
        </div>
      </div>
      <Scene className="t-banner-art" />
    </div>
  );
}

function ModuleTag({ module: m }: { module: PlanModule }) {
  return (
    <div className="t-tag" style={schoolVars(m)}>
      <span>{m.title.replace(' — ', ' · ')}</span>
    </div>
  );
}

function Segment({
  days,
  medal,
  p,
  cur,
  open,
  setOpen,
  decos,
}: {
  days: TrailDay[];
  medal: boolean;
  p: Progress;
  cur: TrailDay | null;
  open: Open;
  setOpen: (o: Open) => void;
  decos: boolean;
}) {
  const m = days[0].module;
  const pts = days.map((d, k) => ({ x: xOf(d.i), y: PAD + k * ROW }));
  const lastY = pts[pts.length - 1].y;
  if (medal) pts.push({ x: 50, y: lastY + MEDAL_GAP });
  const height = medal ? lastY + MEDAL_GAP + 78 : lastY + PAD;
  const segs = pts.slice(1).map((b, k) => {
    const a = pts[k];
    const dy = (b.y - a.y) / 2;
    return { d: `M${a.x} ${a.y} C${a.x} ${a.y + dy} ${b.x} ${b.y - dy} ${b.x} ${b.y}`, done: dayDone(p, days[k]) };
  });
  const moduleDays = TRAIL.filter((d) => d.module.id === m.id);
  const moduleDone = moduleDays.every((d) => dayDone(p, d));
  const Decos = SCHOOL_DECOS[m.school];

  return (
    <div className="t-seg" style={{ ...schoolVars(m), height }}>
      <svg className="t-path" viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" aria-hidden="true">
        {segs.map((s, k) => (
          <path key={k} d={s.d} className={'road' + (s.done ? ' done' : '')} vectorEffect="non-scaling-stroke" />
        ))}
        {segs.map((s, k) => (
          <path key={'d' + k} d={s.d} className="dots" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>

      {decos &&
        Decos.map((D, k) => {
          // ilustrações nas margens (só aparecem em telas largas)
          const row = k === 0 ? 1 : 5;
          if (row >= days.length) return null;
          return (
            <div key={k} className={'t-deco ' + (k === 0 ? 'left' : 'right')} style={{ top: pts[row].y - 60 }}>
              <D />
            </div>
          );
        })}

      {days.map((d, k) => {
        const { x, y } = pts[k];
        const done = dayDone(p, d);
        const isCur = cur?.i === d.i;
        const kind = dayKind(d);
        const status = done ? 'done' : isCur ? 'current' : 'todo';
        const started = isCur && d.main.some((it) => itemDone(p, it));
        return (
          <Fragment key={d.i}>
            {isCur && (
              <button
                className="t-start"
                style={{ left: `${x}%`, top: y - 78 }}
                onClick={() => {
                  const s = nextStep(p);
                  if (s) navigate(s.href);
                }}
              >
                {started ? 'CONTINUAR' : 'INICIAR'}
              </button>
            )}
            <button
              className={`t-node ${status}${kind === 'game' ? ' game' : ''}`}
              style={{ left: `${x}%`, top: y }}
              aria-label={`Dia ${d.n}: ${d.day.title}`}
              onClick={() => setOpen(open?.kind === 'day' && open.i === d.i ? null : { kind: 'day', i: d.i })}
            >
              <NodeIcon kind={kind} m={m} />
              {done && (
                <span className="t-check">
                  <IconCheck />
                </span>
              )}
            </button>
            <Caption x={x} y={y} status={status} k={`Dia ${d.n} · ${KIND_LABEL[kind]}`} t={d.day.title} />
            {open?.kind === 'day' && open.i === d.i && (
              <DayPopover d={d} p={p} isCur={isCur} done={done} y={y} onClose={() => setOpen(null)} />
            )}
          </Fragment>
        );
      })}

      {medal && (
        <>
          <button
            className={'t-landmark' + (moduleDone ? ' done' : '')}
            style={{ left: '50%', top: pts[pts.length - 1].y }}
            aria-label={`Medalha: ${SCHOOL_NAMES[m.school]}`}
            onClick={() => setOpen(open?.kind === 'medal' ? null : { kind: 'medal', id: m.id })}
          >
            <Medal school={m.school} done={moduleDone} />
          </button>
          <Caption
            x={50}
            y={pts[pts.length - 1].y}
            gap={58}
            status={moduleDone ? 'done' : 'todo'}
            k={moduleDone ? 'Medalha conquistada' : 'Medalha'}
            t={SCHOOL_NAMES[m.school]}
          />
          {open?.kind === 'medal' && open.id === m.id && (
            <Popover y={pts[pts.length - 1].y + 52} onClose={() => setOpen(null)} head={<b>Medalha: {SCHOOL_NAMES[m.school]}</b>}>
              <p className="small text-2" style={{ margin: '0 0 8px' }}>
                {m.intro}
              </p>
              <div className="small bold">
                {moduleDays.filter((d) => dayDone(p, d)).length} de {moduleDays.length} dias concluídos
              </div>
            </Popover>
          )}
        </>
      )}
    </div>
  );
}

function NodeIcon({ kind, m }: { kind: NodeKind; m: PlanModule }) {
  if (kind === 'game') return <IconTrophy width={32} height={32} />;
  if (kind === 'defesa')
    return (
      <span className="t-disc">
        <PieceIcon piece="bN" size={32} />
      </span>
    );
  const piece: Record<Exclude<NodeKind, 'game' | 'defesa'>, string> = {
    metodo: 'wP',
    principios: 'wP',
    abertura: 'wN',
    'meio-jogo': 'wR',
    final: 'wK',
    tatica: 'wQ',
    escola: SCHOOL_PIECE[m.school],
  };
  return <PieceIcon piece={piece[kind]} size={40} />;
}

function Caption({ x, y, k, t, status, gap = 46 }: { x: number; y: number; k: string; t: string; status: string; gap?: number }) {
  const right = x <= 50;
  return (
    <div
      className={`t-cap ${right ? 'right' : 'left'} ${status}`}
      style={right ? { left: `calc(${x}% + ${gap}px)`, top: y } : { right: `calc(${100 - x}% + ${gap}px)`, top: y }}
    >
      <div className="t-cap-k">{k}</div>
      <div className="t-cap-t">{t}</div>
    </div>
  );
}

function Popover({ y, head, children, onClose }: { y: number; head: ReactNode; children: ReactNode; onClose: () => void }) {
  return (
    <div className="t-pop" style={{ top: y }}>
      <div className="t-pop-head">
        <div style={{ flex: 1, minWidth: 0 }}>{head}</div>
        <button className="icon-btn" onClick={onClose} aria-label="Fechar">
          <IconX width={18} height={18} />
        </button>
      </div>
      {children}
    </div>
  );
}

function itemIcon(it: PlanItem) {
  if (it.type === 'game') return <IconTrophy width={18} height={18} />;
  if (it.type === 'lesson') return <IconPlan width={18} height={18} />;
  if (it.type === 'drill') return <IconBook width={18} height={18} />;
  return <IconPuzzle width={18} height={18} />;
}

function DayPopover({ d, p, isCur, done, y, onClose }: { d: TrailDay; p: Progress; isCur: boolean; done: boolean; y: number; onClose: () => void }) {
  const firstOpen = d.main.find((it) => !itemDone(p, it)) ?? d.main[0];
  const started = d.main.some((it) => itemDone(p, it));
  const go = () => {
    const s = isCur ? nextStep(p) : null;
    navigate(s ? s.href : planItemHref(done ? d.main[0] : firstOpen));
  };
  return (
    <Popover
      y={y + 50}
      onClose={onClose}
      head={
        <>
          <div className="t-pop-k">
            Dia {d.n} · {SCHOOL_NAMES[d.module.school]}
          </div>
          <div className="bold">{d.day.title}</div>
        </>
      }
    >
      {d.day.items.map((it, k) => {
        const ok = itemDone(p, it);
        return (
          <div key={k} className="t-pop-item" role="button" onClick={() => navigate(planItemHref(it))}>
            <span className="t-pop-ic" style={{ color: ok ? 'var(--green-2)' : 'var(--text-2)' }}>
              {itemIcon(it)}
            </span>
            <span style={{ flex: 1, minWidth: 0 }} className={ok ? 'muted' : ''}>
              {it.type === 'game' ? 'Partida: ' : ''}
              {planItemTitle(it)}
              {(it.type === 'puzzles' || it.type === 'drill') && <span className="tiny muted"> · extra</span>}
            </span>
            {ok ? <span className="check-dot done" /> : <IconRight width={18} height={18} style={{ color: 'var(--muted)' }} />}
          </div>
        );
      })}
      <button className={'btn btn-block mt' + (isCur || !done ? ' btn-primary' : '')} onClick={go}>
        {isCur ? (started ? 'CONTINUAR' : 'INICIAR') : done ? 'Revisar' : 'Abrir assim mesmo'}
      </button>
      {!isCur && !done && <div className="tiny muted mt center">Dica: a trilha funciona melhor na ordem.</div>}
    </Popover>
  );
}

/** Cartão "Continuar a trilha" para o fim de lições e partidas. */
export function ContinueTrail() {
  const next = nextStep(useProgress((s) => s));
  if (!next) return null;
  return (
    <div className="card mt" style={{ background: '#2e2c29' }}>
      <div className="tiny muted bold">PRÓXIMO PASSO DA TRILHA · DIA {next.day.n}</div>
      <div className="bold" style={{ marginTop: 2 }}>
        {next.title}
      </div>
      <div className="row" style={{ gap: 8, marginTop: 10 }}>
        <button className="btn btn-primary btn-small" onClick={() => navigate(next.href)}>
          Continuar a trilha
        </button>
        <button className="btn btn-small btn-ghost" onClick={() => navigate('/plano')}>
          Ver a trilha
        </button>
      </div>
    </div>
  );
}
