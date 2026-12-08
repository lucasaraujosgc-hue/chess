import { LESSONS } from '../content';
import { SCHOOL_NAMES } from '../content/types';
import { useProgress } from '../lib/store';
import { navigate } from '../lib/router';
import { IconKing, IconCpu } from '../components/Icons';

export default function Endgames() {
  const p = useProgress((s) => s);
  const lessons = LESSONS.filter((l) => l.kind === 'final');
  const practices = lessons.flatMap((l) => (l.practice ?? []).map((pr) => ({ lesson: l, pr })));
  return (
    <div style={{ maxWidth: 920 }}>
      <div className="page-title">
        <h1>Finais</h1>
      </div>
      <p className="text-2">
        Capablanca dizia que o iniciante deveria estudar os finais primeiro; a escola soviética fez deles treino diário. Aqui estão os
        mates básicos, os finais de rei e peão e os finais de torre — com prática contra o Stockfish.
      </p>
      <div className="section-title">Lições</div>
      {lessons.map((l) => (
        <div key={l.id} className="list-item" onClick={() => navigate(`/licao/${l.id}`)}>
          <div className="li-icon">
            <IconKing />
          </div>
          <div className="li-body">
            <div className="li-title">{l.title}</div>
            <div className="li-sub">
              {SCHOOL_NAMES[l.school]} · {l.summary}
            </div>
          </div>
          <span className={'check-dot' + (p.lessons[l.id]?.done ? ' done' : '')} />
        </div>
      ))}
      <div className="section-title">Pratique contra o computador</div>
      {practices.map(({ lesson, pr }, i) => (
        <div
          key={i}
          className="list-item"
          onClick={() =>
            navigate(
              `/analise?fen=${encodeURIComponent(pr.fen)}&jogar=${pr.side}&meta=${pr.goal}&titulo=${encodeURIComponent(pr.title)}`,
            )
          }
        >
          <div className="li-icon">
            <IconCpu />
          </div>
          <div className="li-body">
            <div className="li-title">{pr.title}</div>
            <div className="li-sub">
              {lesson.title} · {pr.say.replace(/[{}*]/g, '')}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
