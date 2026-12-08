import { useMemo, type CSSProperties } from 'react';
import { lessonById, planItemHref, planItemTitle } from '../content';
import { SCHOOL_NAMES } from '../content/types';
import { useProgress, streakDays, today } from '../lib/store';
import { isDue } from '../lib/srs';
import { navigate } from '../lib/router';
import { IconFire, IconPuzzle, IconBook, IconRight, IconPlay } from '../components/Icons';
import { PieceIcon, RichText } from '../lib/text';
import type { Progress } from '../lib/progress-model';
import { TRAIL, TOTAL_DAYS, KIND_LABEL, currentTrailDay, dayDone, itemDone, nextStep } from '../lib/trail';
import { Trail } from '../components/Trail';
import { SCHOOL_COLOR, SCHOOL_SCENE, SCHOOL_SHADOW, TrophyScene } from '../components/Illustrations';

export { itemDone, currentDay } from '../lib/trail';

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

export default function Today() {
  const p = useProgress((s) => s);
  const streak = streakDays(p);
  const todayAct = p.days[today()];
  const due = useMemo(() => Object.values(p.cards).filter((c) => isDue(c)), [p.cards]);
  const dueLines = due.filter((c) => c.id.startsWith('line:')).length;
  const duePuzzles = due.filter((c) => c.id.startsWith('puz:')).length;
  const cur = currentTrailDay(p);
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  const tip = TIPS[new Date().getDate() % TIPS.length];
  const warmup = Math.max(3, Math.round(p.settings.sessionMinutes / 6));
  const ci = cur ? cur.i : TOTAL_DAYS - 1;
  const extras = cur ? cur.day.items.filter((it) => it.type === 'puzzles' || it.type === 'drill') : [];

  return (
    <div style={{ maxWidth: 920 }}>
      <div className="hero">
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ marginBottom: 4 }}>{hello}!</h1>
            <div className="text-2">
              {cur ? 'Seu próximo passo na trilha está logo abaixo.' : 'Você concluiu a trilha inteira! Continue com puzzles, revisões e partidas.'}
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

      <StartCard p={p} />

      <div className="row" style={{ margin: '22px 0 0' }}>
        <div className="section-title" style={{ margin: 0, flex: 1 }}>
          Sua trilha
        </div>
        <a href="#/plano" className="small bold" style={{ color: 'var(--green-2)' }}>
          Ver a trilha completa
        </a>
      </div>
      <Trail from={Math.max(0, ci - 1)} to={Math.min(TOTAL_DAYS - 1, ci + 3)} banners={false} />

      <div className="section-title">Treino extra de hoje</div>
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
        {extras.map((it, i) => (
          <SessionCard
            key={i}
            icon={it.type === 'drill' ? <IconBook /> : <IconPuzzle />}
            title={planItemTitle(it)}
            sub={`Extra do dia ${cur!.n}: ${it.type === 'drill' ? 'fixe as linhas da lição na memória' : 'puzzles para praticar o tema'}`}
            onClick={() => navigate(planItemHref(it))}
          />
        ))}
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

/** O grande botão "Iniciar": leva direto ao próximo passo da trilha. */
function StartCard({ p }: { p: Progress }) {
  const step = nextStep(p);
  const doneDays = TRAIL.filter((d) => dayDone(p, d)).length;
  if (!step)
    return (
      <div className="start-card" style={{ '--sc': '#e3a72b', '--sc-sh': '#9c6d0f' } as CSSProperties}>
        <TrophyScene className="start-art" />
        <div>
          <div className="start-k">Trilha concluída</div>
          <h2>Você passou pelas três escolas!</h2>
          <div className="text-2 small">Agora o treino é contínuo: puzzles, revisões e as suas próprias partidas.</div>
          <button className="btn btn-primary btn-start" onClick={() => navigate('/puzzles')}>
            <IconPlay width={22} height={22} /> TREINAR
          </button>
        </div>
      </div>
    );
  const m = step.day.module;
  const Scene = SCHOOL_SCENE[m.school];
  const kind = step.item.type === 'game' ? KIND_LABEL.game : step.item.type === 'lesson' ? KIND_LABEL[lessonById.get(step.item.id)?.kind ?? 'principios'] : '';
  const doneInDay = step.day.main.filter((it) => itemDone(p, it)).length;
  return (
    <div className="start-card" style={{ '--sc': SCHOOL_COLOR[m.school], '--sc-sh': SCHOOL_SHADOW[m.school] } as CSSProperties}>
      <Scene className="start-art" />
      <div>
        <div className="start-k">
          Dia {step.day.n} de {TOTAL_DAYS} · {SCHOOL_NAMES[m.school]}
        </div>
        <h2>{step.day.day.title}</h2>
        <div className="text-2 small">
          {kind}: <b>{step.title}</b>
          {step.day.main.length > 1 && ` · ${doneInDay} de ${step.day.main.length} feitos hoje`}
        </div>
        <button className="btn btn-primary btn-start" onClick={() => navigate(step.href)}>
          <IconPlay width={22} height={22} /> {step.started ? 'CONTINUAR' : 'INICIAR'}
        </button>
      </div>
      <div className="start-prog">
        <div className="progress-bar">
          <div style={{ width: `${(doneDays / TOTAL_DAYS) * 100}%` }} />
        </div>
        <span className="tiny text-2">
          {doneDays}/{TOTAL_DAYS} dias da trilha
        </span>
      </div>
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
