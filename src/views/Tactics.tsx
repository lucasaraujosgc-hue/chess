import { LESSONS, PUZZLES, THEMES } from '../content';
import { useProgress } from '../lib/store';
import { isDue } from '../lib/srs';
import { navigate } from '../lib/router';
import { IconPuzzle, IconRefresh, IconTarget, IconUser } from '../components/Icons';
import { currentStatus } from '../lib/api';

export default function Tactics() {
  const p = useProgress((s) => s);
  const lessons = LESSONS.filter((l) => l.kind === 'tatica');
  const due = Object.values(p.cards).filter((c) => c.id.startsWith('puz:') && isDue(c)).length;
  const st = currentStatus();
  const recent = p.puzzle.recent.slice(0, 20);
  const acc = recent.length ? Math.round((recent.filter((r) => r.ok).length / recent.length) * 100) : null;
  return (
    <div style={{ maxWidth: 920 }}>
      <div className="page-title">
        <h1>Táticas</h1>
      </div>
      <div className="grid grid-3">
        <div className="stat">
          <div className="stat-v">{Math.round(p.puzzle.rating)}</div>
          <div className="stat-l">Rating de puzzles (máx. {Math.round(p.puzzle.best)})</div>
        </div>
        <div className="stat">
          <div className="stat-v">{p.puzzle.solved}</div>
          <div className="stat-l">Resolvidos de {p.puzzle.count}</div>
        </div>
        <div className="stat">
          <div className="stat-v">{acc === null ? '—' : `${acc}%`}</div>
          <div className="stat-l">Acerto nos últimos 20</div>
        </div>
      </div>
      <div className="grid mt" style={{ gap: 8 }}>
        <div className="list-item" onClick={() => navigate('/puzzles')}>
          <div className="li-icon">
            <IconTarget />
          </div>
          <div className="li-body">
            <div className="li-title">Resolver puzzles</div>
            <div className="li-sub">
              {st?.puzzles ? `${st.puzzles.toLocaleString('pt-BR')} puzzles do Lichess no seu servidor` : `${PUZZLES.length} puzzles embutidos`} ·
              ajustados ao seu rating
            </div>
          </div>
        </div>
        <div className="list-item" onClick={() => navigate('/puzzles?fonte=revisao')}>
          <div className="li-icon">
            <IconRefresh />
          </div>
          <div className="li-body">
            <div className="li-title">Revisar os que errei</div>
            <div className="li-sub">{due ? `${due} para revisar hoje` : 'Nenhum vencendo hoje'}</div>
          </div>
        </div>
        <div className="list-item" onClick={() => navigate('/puzzles?fonte=meus')}>
          <div className="li-icon">
            <IconUser />
          </div>
          <div className="li-body">
            <div className="li-title">Meus erros (partidas do Chess.com)</div>
            <div className="li-sub">Posições das suas partidas em que o Stockfish achou um lance muito melhor</div>
          </div>
        </div>
      </div>

      <div className="section-title">Lições de tática</div>
      {lessons.map((l) => (
        <div key={l.id} className="list-item" onClick={() => navigate(`/licao/${l.id}`)}>
          <div className="li-icon">
            <IconPuzzle />
          </div>
          <div className="li-body">
            <div className="li-title">{l.title}</div>
            <div className="li-sub">{l.summary}</div>
          </div>
          <span className={'check-dot' + (p.lessons[l.id]?.done ? ' done' : '')} />
        </div>
      ))}

      <div className="section-title">Puzzles por tema</div>
      <div className="chip-row">
        {Object.entries(THEMES).map(([k, v]) => (
          <button key={k} className="chip" onClick={() => navigate(`/puzzles?tema=${k}`)}>
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
