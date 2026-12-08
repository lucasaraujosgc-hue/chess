import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { BoardArea } from '../components/BoardArea';
import { LESSONS, lessonById } from '../content';
import type { DrillLine, Lesson } from '../content/types';
import { checkSquare, destsOf, parseMoves, START_FEN } from '../chess/util';
import { playSound, soundForMove } from '../board/sounds';
import { addActivity, getProgress, updateProgress, useProgress } from '../lib/store';
import { newCard, review, isDue, describeInterval } from '../lib/srs';
import { navigate } from '../lib/router';
import type { Badge, Shape } from '../board/Board';
import { FigMove, PieceIcon } from '../lib/text';
import { IconBack, IconBulb } from '../components/Icons';
import { loadOpenings, openingForLine, translateOpening } from '../chess/openings';

interface Item {
  cardId: string;
  lesson: Lesson;
  line: DrillLine;
  index: number;
}

const ALL: Item[] = LESSONS.flatMap((l) => (l.lines ?? []).map((line, index) => ({ cardId: `line:${l.id}:${index}`, lesson: l, line, index })));

export default function Drill({ lessonId }: { lessonId: string | null }) {
  const cards = useProgress((p) => p.cards);
  const settings = useProgress((p) => p.settings);
  const [queue, setQueue] = useState<Item[] | null>(() => {
    if (lessonId) return ALL.filter((i) => i.lesson.id === lessonId);
    return null;
  });
  const due = useMemo(
    () =>
      ALL.filter((i) => cards[i.cardId] && isDue(cards[i.cardId])).sort((a, b) => cards[a.cardId].due - cards[b.cardId].due),
    [cards],
  );
  const repIds = [settings.repWhite, settings.repBlackE4, settings.repBlackD4];
  const fresh = ALL.filter((i) => !cards[i.cardId]).sort((a, b) => (repIds.includes(b.lesson.id) ? 1 : 0) - (repIds.includes(a.lesson.id) ? 1 : 0));

  if (!queue) {
    const studied = ALL.filter((i) => cards[i.cardId]);
    return (
      <div style={{ maxWidth: 820 }}>
        <div className="page-title">
          <button className="icon-btn" onClick={() => navigate('/aberturas')}>
            <IconBack />
          </button>
          <h1>Treino de aberturas</h1>
        </div>
        <p className="text-2">
          Você joga o seu lado da linha e o app joga o adversário. Cada linha volta em intervalos crescentes (1 dia, 3 dias, uma semana…) —
          a <b>repetição espaçada</b>, o método mais eficiente para memorizar.
        </p>
        <div className="grid grid-2">
          <div className="card">
            <h3>Revisões de hoje</h3>
            <div className="stat-v" style={{ fontSize: '2rem', fontWeight: 900 }}>
              {due.length}
            </div>
            <p className="small muted">linhas vencendo · {studied.length} no seu acervo</p>
            <button className="btn btn-primary btn-block" disabled={!due.length} onClick={() => setQueue(due)}>
              Revisar agora
            </button>
          </div>
          <div className="card">
            <h3>Aprender linhas novas</h3>
            <p className="small muted">As linhas entram automaticamente quando você conclui uma lição; aqui você pode adiantar.</p>
            <button className="btn btn-block" disabled={!fresh.length} onClick={() => setQueue(fresh.slice(0, 5))}>
              5 linhas novas {fresh.length ? '' : '(todas já estão no acervo)'}
            </button>
          </div>
        </div>
        <div className="section-title">Treinar uma abertura específica</div>
        {LESSONS.filter((l) => l.lines?.length).map((l) => {
          const n = l.lines!.length;
          const learned = l.lines!.filter((_, i) => cards[`line:${l.id}:${i}`]).length;
          return (
            <div key={l.id} className="list-item" onClick={() => setQueue(ALL.filter((i) => i.lesson.id === l.id))}>
              <div className="li-icon">
                <PieceIcon piece={l.side === 'b' ? 'bN' : 'wN'} size={34} />
              </div>
              <div className="li-body">
                <div className="li-title">{l.title}</div>
                <div className="li-sub">
                  {n} linha(s) · {learned} no acervo
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
  if (!queue.length)
    return (
      <div className="empty-state">
        Nenhuma linha para treinar. <a href="#/treino">Voltar</a>
      </div>
    );
  return <DrillSession queue={queue} onExit={() => (lessonId ? navigate('/aberturas') : setQueue(null))} />;
}

function DrillSession({ queue, onExit }: { queue: Item[]; onExit: () => void }) {
  const [qi, setQi] = useState(0);
  const item = queue[qi];
  return <DrillLineRun key={qi + item.cardId} item={item} pos={qi} total={queue.length} next={qi + 1 < queue.length ? () => setQi(qi + 1) : null} onExit={onExit} />;
}

function DrillLineRun({ item, pos, total, next, onExit }: { item: Item; pos: number; total: number; next: (() => void) | null; onExit: () => void }) {
  const sans = useMemo(() => {
    const c = new Chess(item.line.fen ?? START_FEN);
    return parseMoves(item.line.moves).map((s) => c.move(s));
  }, [item]);
  const startFen = item.line.fen ?? START_FEN;
  const userColor = item.line.side;
  const [ply, setPly] = useState(0); // lances já jogados
  const [fen, setFen] = useState(startFen);
  const [last, setLast] = useState<[string, string] | null>(null);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [hint, setHint] = useState(0);
  const [stepMistakes, setStepMistakes] = useState(0);
  const [done, setDone] = useState<{ ivl: string } | null>(null);
  const [opening, setOpening] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const turnAt = (n: number) => new Chess(n === 0 ? startFen : sans[n - 1].after).turn();

  // joga automaticamente os lances do adversário
  useEffect(() => {
    if (done) return;
    if (ply >= sans.length) {
      finish();
      return;
    }
    if (turnAt(ply) !== userColor) {
      later(ply === 0 ? 500 : 380, () => {
        const m = sans[ply];
        setFen(m.after);
        setLast([m.from, m.to]);
        setBadges([]);
        playSound(soundForMove(m));
        setPly(ply + 1);
      });
    }
  }, [ply]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    void loadOpenings().then(() => {
      const fens = [startFen, ...sans.slice(0, ply).map((m) => m.after)];
      const o = openingForLine(fens);
      setOpening(o ? `${o.eco} · ${translateOpening(o.name)}` : null);
    });
  }, [ply, sans, startFen]);

  const finish = () => {
    const q = mistakes === 0 ? (hint > 0 ? 4 : 5) : mistakes === 1 ? 3 : 1;
    let ivl = '';
    updateProgress((p) => {
      const card = p.cards[item.cardId] ?? newCard(item.cardId);
      const r = review(card, q);
      p.cards[item.cardId] = r;
      ivl = describeInterval(r);
    });
    addActivity('drills', 4 + (mistakes === 0 ? 4 : 0));
    playSound(mistakes === 0 ? 'correct' : 'notify');
    setDone({ ivl: q >= 3 ? ivl : 'daqui a 10 minutos' });
  };

  const expected = sans[ply];
  const onMove = (o: string, d: string, pr?: string) => {
    if (!expected || turnAt(ply) !== userColor || done) return;
    const c = new Chess(fen);
    let m;
    try {
      m = c.move({ from: o, to: d, promotion: pr });
    } catch {
      setFen(fen);
      return;
    }
    if (m.san === expected.san) {
      setFen(m.after);
      setLast([m.from, m.to]);
      setBadges([{ square: m.to, kind: 'correct' }]);
      playSound(soundForMove(m));
      setHint(0);
      setStepMistakes(0);
      setPly(ply + 1);
    } else {
      setFen(m.after);
      setLast([m.from, m.to]);
      setBadges([{ square: m.to, kind: 'incorrect' }]);
      playSound('incorrect');
      setMistakes((x) => x + 1);
      const sm = stepMistakes + 1;
      setStepMistakes(sm);
      if (sm >= 2) setHint(2);
      const prevFen = fen;
      const prevLast = last;
      later(650, () => {
        setFen(prevFen);
        setLast(prevLast);
        setBadges([]);
      });
    }
  };

  const chess = useMemo(() => new Chess(fen), [fen]);
  const userTurn = !done && expected && turnAt(ply) === userColor;
  const shapes: Shape[] = [];
  if (userTurn && hint >= 1) shapes.push({ orig: expected.from, brush: 'green' });
  if (userTurn && hint >= 2) shapes.push({ orig: expected.from, dest: expected.to, brush: 'green' });
  const card = getProgress().cards[item.cardId];

  return (
    <div className="study">
      <div>
        <BoardArea
          fen={fen}
          orientation={userColor === 'w' ? 'white' : 'black'}
          movable={userTurn ? (userColor === 'w' ? 'white' : 'black') : null}
          dests={userTurn ? destsOf(chess) : undefined}
          lastMove={last}
          check={checkSquare(chess)}
          badges={badges}
          shapes={shapes}
          onMove={onMove}
        />
        {opening && <div className="opening-name">{opening}</div>}
      </div>
      <div className="panel">
        <div className="panel-head">
          <div className="row">
            <button className="icon-btn" onClick={onExit}>
              <IconBack />
            </button>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="bold">{item.line.name}</div>
              <div className="small muted">{item.lesson.title}</div>
            </div>
            <span className="pill">
              {pos + 1}/{total}
            </span>
          </div>
          <div className="progress-bar" style={{ marginTop: 10 }}>
            <div style={{ width: `${(ply / sans.length) * 100}%` }} />
          </div>
        </div>
        <div className="panel-body">
          {done ? (
            <div className="lesson-complete">
              <div className="big">{mistakes === 0 ? '🎯' : '📚'}</div>
              <h2>{mistakes === 0 ? 'Linha perfeita!' : `Linha concluída com ${mistakes} erro(s)`}</h2>
              <p className="text-2">Próxima revisão: {done.ivl}.</p>
              <div className="grid" style={{ gap: 8 }}>
                {next && (
                  <button className="btn btn-primary btn-block" onClick={next}>
                    Próxima linha
                  </button>
                )}
                <button className="btn btn-block" onClick={onExit}>
                  {next ? 'Parar por aqui' : 'Concluir'}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="your-turn" style={{ marginTop: 0 }}>
                <span className={'turn-dot ' + userColor} />
                {userTurn ? 'Sua vez: jogue o lance da linha' : 'Aguarde o lance do adversário…'}
              </div>
              <div className="small mt" style={{ lineHeight: 1.9 }}>
                {sans.slice(0, ply).map((m, i) => (
                  <span key={i}>
                    {(() => {
                      const startBlack = new Chess(startFen).turn() === 'b';
                      const idx = i + (startBlack ? 1 : 0);
                      return idx % 2 === 0 ? <span className="muted">{Math.floor(idx / 2) + 1}. </span> : null;
                    })()}
                    <FigMove san={m.san} />{' '}
                  </span>
                ))}
                {userTurn && <span className="muted">?</span>}
              </div>
              {mistakes > 0 && <div className="small muted mt">Erros nesta linha: {mistakes}</div>}
              {card && <div className="tiny muted mt">Revisões: {card.reps} · intervalo atual: {card.ivl} dia(s)</div>}
            </>
          )}
        </div>
        {!done && (
          <div className="panel-foot">
            <button className="btn btn-small" disabled={!userTurn} onClick={() => setHint(Math.min(2, hint + 1))}>
              <IconBulb width={18} height={18} /> Dica
            </button>
            <span className="spacer" />
            <button className="btn btn-small btn-ghost" onClick={() => navigate(`/licao/${item.lesson.id}`)}>
              Ver a lição
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export { lessonById };
