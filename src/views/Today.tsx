import { useMemo } from 'react';
import { PLAN, lessonById, gameById, planItemHref, planItemTitle } from '../content';
import type { PlanItem } from '../content/types';
import { SCHOOL_NAMES } from '../content/types';
import { useProgress, streakDays, today } from '../lib/store';
import { isDue } from '../lib/srs';
import { navigate } from '../lib/router';
import { IconFire, IconPuzzle, IconBook, IconPlan, IconTrophy, IconRight } from '../components/Icons';
import { PieceIcon, RichText } from '../lib/text';
import type { Progress } from '../lib/progress-model';

const TIPS = [
  'Antes de cada lance: **Xeques, Capturas e Ameaças** — as suas e as do adversário.',
  'Depois de escolher o lance, pergunte: *que peça fica desprotegida?* (blunder check).',
  'Com vantagem material, **troque peças**; com desvantagem, evite trocas.',
  'Cavalos antes dos bispos, roque cedo, Dama em casa até as peças menores saírem.',
  'Torres pertencem às **colunas abertas** — e depois à 7ª fileira.',
  'Quem está mais desenvolvido deve **abrir o jogo**.',
  'Ataque a **base** da cadeia de peões (Nimzowitsch).',
  'Com roques opostos, avance os peões contra o rei adversário: **tempo é tudo**.',
  'No final, o **rei é uma peça de ataque**: centralize-o.',
  'Peão passado deve ser **bloqueado** por uma peça (de preferência um cavalo).',
  'Jogue algumas partidas **rápidas (10–15 min)** por semana: é onde o pensamento melhora.',
  'Perdeu? Reveja a partida e ache **o momento em que ela virou** — sem o computador primeiro.',
  'Peças soltas caem: mantenha suas peças protegidas umas pelas outras.',
  'Um lance de espera pode ser o lance mais forte (veja a Imortal do Zugzwang).',
  'Quando não souber o que fazer, **melhore a sua pior peça**.',
  'Rei e peão: **rei na frente, peão atrás**, e lute pela oposição.',
  'Finais de torre: torre **ativa** e **atrás** do peão passado.',
  'Contra um gambito, devolver o peão para desenvolver costuma ser o melhor.',
];

export function itemDone(p: Progress, it: PlanItem) {
  if (it.type === 'lesson') return !!p.lessons[it.id]?.done;
  if (it.type === 'game') return !!p.lessons[`game:${it.id}`]?.done;
  return false;
}

export function currentDay(p: Progress) {
  for (const m of PLAN)
    for (let i = 0; i < m.days.length; i++) {
      const d = m.days[i];
      const main = d.items.filter((it) => it.type === 'lesson' || it.type === 'game');
      if (main.some((it) => !itemDone(p, it))) return { module: m, index: i, day: d };
    }
  return null;
}

export default function Today() {
  const p = useProgress((s) => s);
  const streak = streakDays(p);
  const todayAct = p.days[today()];
  const due = useMemo(() => Object.values(p.cards).filter((c) => isDue(c)), [p.cards]);
  const dueLines = due.filter((c) => c.id.startsWith('line:')).length;
  const duePuzzles = due.filter((c) => c.id.startsWith('puz:')).length;
  const cur = currentDay(p);
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  const tip = TIPS[new Date().getDate() % TIPS.length];
  const dayNumber = cur ? PLAN.slice(0, PLAN.indexOf(cur.module)).reduce((a, m) => a + m.days.length, 0) + cur.index + 1 : null;
  const totalDays = PLAN.reduce((a, m) => a + m.days.length, 0);
  const warmup = Math.max(3, Math.round(p.settings.sessionMinutes / 6));

  return (
    <div style={{ maxWidth: 920 }}>
      <div className="hero">
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ marginBottom: 4 }}>{hello}!</h1>
            <div className="text-2">
              {dayNumber ? (
                <>
                  Dia <b>{dayNumber}</b> de {totalDays} do plano · {SCHOOL_NAMES[cur!.module.school]}
                </>
              ) : (
                'Você concluiu o plano inteiro! Continue com puzzles, revisões e partidas.'
              )}
            </div>
          </div>
          <div className="row" style={{ gap: 14 }}>
            <div className="center" title="Dias seguidos estudando">
              <div className="row" style={{ gap: 4, justifyContent: 'center', color: streak ? '#ff9f43' : 'var(--muted)' }}>
                <IconFire width={22} height={22} />
                <span className="bold" style={{ fontSize: '1.3rem' }}>
                  {streak}
                </span>
              </div>
              <div className="tiny muted">sequência</div>
            </div>
            <div className="center" title="Rating de puzzles">
              <div className="bold" style={{ fontSize: '1.3rem' }}>
                {Math.round(p.puzzle.rating)}
              </div>
              <div className="tiny muted">puzzles</div>
            </div>
          </div>
        </div>
        {todayAct && (
          <div className="small muted mt">
            Hoje: {todayAct.xp} XP · {todayAct.lessons} lição(ões) · {todayAct.puzzles} puzzle(s) · {todayAct.drills} treino(s)
          </div>
        )}
      </div>

      <div className="section-title">Sessão de hoje</div>
      <div className="grid" style={{ gap: 8 }}>
        <SessionCard
          icon={<IconPuzzle />}
          title="Aquecimento tático"
          sub={`${warmup} puzzles do seu nível — calcule antes de mexer a peça`}
          onClick={() => navigate(`/puzzles?n=${warmup}`)}
        />
        <SessionCard
          icon={<IconBook />}
          title="Revisão de aberturas"
          sub={
            dueLines
              ? `${dueLines} linha(s) para revisar hoje (repetição espaçada)`
              : Object.keys(p.cards).some((k) => k.startsWith('line:'))
                ? 'Nada vencendo hoje — treine livremente se quiser'
                : 'As linhas entram aqui quando você concluir lições de abertura'
          }
          badge={dueLines || undefined}
          onClick={() => navigate('/treino')}
        />
        {duePuzzles > 0 && (
          <SessionCard
            icon={<IconPuzzle />}
            title="Revisar puzzles errados"
            sub={`${duePuzzles} puzzle(s) para tentar de novo`}
            badge={duePuzzles}
            onClick={() => navigate('/puzzles?fonte=revisao')}
          />
        )}
        {cur &&
          cur.day.items.map((it, i) => (
            <SessionCard
              key={i}
              icon={it.type === 'game' ? <IconTrophy /> : it.type === 'lesson' ? <IconPlan /> : <IconPuzzle />}
              title={(it.type === 'game' ? 'Partida: ' : it.type === 'lesson' ? 'Lição: ' : '') + planItemTitle(it)}
              sub={
                it.type === 'lesson'
                  ? lessonById.get(it.id)?.summary
                  : it.type === 'game'
                    ? gameById.get(it.id)?.summary
                    : it.type === 'drill'
                      ? 'Fixe as linhas da lição na memória'
                      : 'Puzzles do tema'
              }
              done={itemDone(p, it)}
              onClick={() => navigate(planItemHref(it))}
            />
          ))}
      </div>

      <div className="section-title">Progresso no plano</div>
      <div className="grid grid-2">
        {PLAN.map((m) => {
          const items = m.days.flatMap((d) => d.items.filter((it) => it.type === 'lesson' || it.type === 'game'));
          const done = items.filter((it) => itemDone(p, it)).length;
          return (
            <a key={m.id} className="card" href="#/plano" style={{ display: 'block' }}>
              <div className="row">
                <span className={'pill ' + m.school}>{SCHOOL_NAMES[m.school]}</span>
                <span className="spacer" />
                <span className="small muted">
                  {done}/{items.length}
                </span>
              </div>
              <div className="bold mt" style={{ marginTop: 8 }}>
                {m.title.replace(/^Módulo \d — /, '')}
              </div>
              <div className="progress-bar mt" style={{ marginTop: 8 }}>
                <div style={{ width: `${(done / Math.max(1, items.length)) * 100}%` }} />
              </div>
            </a>
          );
        })}
      </div>

      <div className="section-title">Dica do dia</div>
      <div className="coach">
        <div className="coach-avatar">
          <PieceIcon piece="wN" size={38} />
        </div>
        <div className="bubble">
          <RichText text={tip} />
        </div>
      </div>
      <InstallHint />
    </div>
  );
}

function SessionCard(props: {
  icon: React.ReactNode;
  title: string;
  sub?: string;
  badge?: number;
  done?: boolean;
  onClick: () => void;
}) {
  return (
    <div className="list-item" onClick={props.onClick} role="button">
      <div className="li-icon" style={{ color: props.done ? 'var(--green-2)' : 'var(--text-2)' }}>
        {props.icon}
      </div>
      <div className="li-body">
        <div className="li-title">{props.title}</div>
        {props.sub && <div className="li-sub">{props.sub}</div>}
      </div>
      {props.badge ? <span className="pill" style={{ background: 'var(--red)', color: '#fff' }}>{props.badge}</span> : null}
      {props.done ? <span className="check-dot done" /> : <IconRight width={20} height={20} style={{ color: 'var(--muted)' }} />}
    </div>
  );
}

function InstallHint() {
  const standalone =
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone);
  if (standalone) return null;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  return (
    <div className="card mt small text-2">
      <b>Instale como app:</b>{' '}
      {ios
        ? 'no Safari, toque em Compartilhar → "Adicionar à Tela de Início".'
        : 'no Chrome, abra o menu ⋮ → "Instalar app" (ou "Adicionar à tela inicial").'}{' '}
      Assim ele abre em tela cheia e funciona offline.
    </div>
  );
}
