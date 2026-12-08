import { GAMES } from '../content';
import { SCHOOL_NAMES, type School } from '../content/types';
import { useProgress } from '../lib/store';
import { navigate } from '../lib/router';
import { PieceIcon } from '../lib/text';

const ORDER: School[] = ['classica', 'hipermoderna', 'sovietica'];

export default function Games() {
  const p = useProgress((s) => s);
  return (
    <div style={{ maxWidth: 920 }}>
      <div className="page-title">
        <h1>Partidas de mestres</h1>
      </div>
      <p className="text-2">
        Partidas clássicas das três escolas, comentadas lance a lance. Nos momentos decisivos o app pergunta: <b>qual lance o mestre jogou?</b>{' '}
        É o treino de cálculo que Botvinnik recomendava.
      </p>
      {ORDER.map((sc) => (
        <section key={sc}>
          <div className="section-title" style={{ color: `var(--${sc})` }}>
            {SCHOOL_NAMES[sc]}
          </div>
          {GAMES.filter((g) => g.school === sc)
            .sort((a, b) => a.year - b.year)
            .map((g) => (
              <div key={g.id} className="list-item" onClick={() => navigate(`/partida/${g.id}`)}>
                <div className="li-icon">
                  <PieceIcon piece={g.result === '0-1' ? 'bK' : 'wK'} size={34} />
                </div>
                <div className="li-body">
                  <div className="li-title">
                    {g.title} <span className="muted small">({g.year})</span>
                  </div>
                  <div className="li-sub">
                    {g.white} × {g.black} · {g.opening} · {g.result}
                  </div>
                </div>
                <span className={'check-dot' + (p.lessons[`game:${g.id}`]?.done ? ' done' : '')} />
              </div>
            ))}
        </section>
      ))}
      <div className="card mt small text-2">
        Quer analisar uma partida sua? Cole o PGN no <a href="#/analise">tabuleiro de análise</a>.
      </div>
    </div>
  );
}
