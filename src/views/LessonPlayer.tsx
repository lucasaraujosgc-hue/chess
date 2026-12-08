import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Move } from 'chess.js';
import { BoardArea } from '../components/BoardArea';
import { IconBack, IconBulb, IconLeft, IconRight, IconCheck } from '../components/Icons';
import { buildFrames } from '../chess/lessonFrames';
import { checkSquare, destsOf } from '../chess/util';
import { playSound, soundForMove } from '../board/sounds';
import type { Badge, Shape } from '../board/Board';
import { RichText, FigMove, PieceIcon, parseShapes } from '../lib/text';
import { lessonById } from '../content';
import { nextStep } from '../lib/trail';
import { SCHOOL_NAMES, KIND_NAMES, type Lesson } from '../content/types';
import { addActivity, getProgress, updateProgress, useProgress } from '../lib/store';
import { newCard } from '../lib/srs';
import { navigate, back } from '../lib/router';
import { openingForLine, loadOpenings, translateOpening } from '../chess/openings';

type Phase = 'anim' | 'show' | 'await' | 'solved' | 'complete';

const PRAISE = ['Isso!', 'Correto!', 'Muito bem!', 'Excelente!', 'Perfeito!', 'Boa!'];

export default function LessonPlayer({ id }: { id: string }) {
  const lesson = lessonById.get(id);
  if (!lesson)
    return (
      <div className="empty-state">
        Lição não encontrada. <a href="#/plano">Voltar ao plano</a>
      </div>
    );
  return <LessonRun key={id} lesson={lesson} />;
}

function LessonRun({ lesson }: { lesson: Lesson }) {
  const frames = useMemo(() => buildFrames(lesson), [lesson]);
  const saved = getProgress().lessons[lesson.id];
  const startIdx = saved && !saved.done && saved.step ? Math.min(saved.step, frames.length - 1) : 0;
  const [idx, setIdx] = useState(startIdx);
  const [phase, setPhase] = useState<Phase>('anim');
  const [fen, setFen] = useState(frames[startIdx].before);
  const [lastMove, setLastMove] = useState<[string, string] | null>(frames[startIdx].lastBefore);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'bad'; text: string } | null>(null);
  const [hint, setHint] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [openingName, setOpeningName] = useState<string | null>(null);
  const score = useRef({ first: 0, total: 0, seen: new Set<number>() });
  const timers = useRef<number[]>([]);
  const dir = useRef<'fwd' | 'back' | 'jump'>('jump');
  const step = lesson.steps[idx];
  const frame = frames[idx];

  const later = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => () => clearTimers(), []);

  // trilha de posições (para mostrar o nome da abertura, como o Chess.com)
  const trails = useMemo(() => {
    const before: string[][] = [];
    const after: string[][] = [];
    let cur: string[] = [];
    lesson.steps.forEach((st, i) => {
      const f = frames[i];
      if (st.fen) cur = [];
      cur = [...cur, f.before, ...f.played.map((m) => m.after)];
      before.push(cur);
      const extra = [f.askMove?.after, f.replyMove?.after].filter(Boolean) as string[];
      cur = [...cur, ...extra];
      after.push(cur);
    });
    return { before, after };
  }, [lesson, frames]);
  useEffect(() => {
    if (lesson.kind !== 'abertura' && lesson.kind !== 'defesa') return;
    void loadOpenings().then(() => {
      const trail = phase === 'solved' ? trails.after[idx] : trails.before[idx];
      const o = openingForLine(trail);
      setOpeningName(o ? `${o.eco} · ${translateOpening(o.name)}` : null);
    });
  }, [idx, phase, lesson, trails]);

  // ---------- entrar num passo ----------
  useEffect(() => {
    clearTimers();
    setBadges([]);
    setFeedback(null);
    setHint(0);
    setMistakes(0);
    const f = frames[idx];
    const hasAsk = !!f.askMove;
    if (dir.current === 'fwd' && f.played.length) {
      setFen(f.before);
      setLastMove(f.lastBefore);
      setPhase('anim');
      f.played.forEach((m, i) => {
        later(350 + i * 650, () => {
          setFen(m.after);
          setLastMove([m.from, m.to]);
          playSound(soundForMove(m));
          if (i === f.played.length - 1) setPhase(hasAsk ? 'await' : 'show');
        });
      });
    } else {
      setFen(f.beforeAsk);
      setLastMove(f.lastBeforeAsk);
      setPhase(hasAsk ? 'await' : 'show');
    }
    // salva onde parou
    updateProgress((p) => {
      const cur = p.lessons[lesson.id] ?? { done: false, at: 0 };
      p.lessons[lesson.id] = { ...cur, step: Math.max(cur.step ?? 0, idx), at: Date.now() };
    });
  }, [idx]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (to: number, how: 'fwd' | 'back' | 'jump') => {
    if (to < 0) return;
    if (to >= frames.length) {
      finish();
      return;
    }
    dir.current = how;
    setIdx(to);
  };
  const next = () => go(idx + 1, 'fwd');
  const prev = () => go(idx - 1, 'back');

  const finish = () => {
    clearTimers();
    setPhase('complete');
    playSound('end');
    const s = score.current;
    updateProgress((p) => {
      p.lessons[lesson.id] = {
        done: true,
        at: Date.now(),
        step: frames.length - 1,
        score: s.first,
        total: s.total,
      };
      // linhas de abertura entram no treino com repetição espaçada
      (lesson.lines ?? []).forEach((_, i) => {
        const cid = `line:${lesson.id}:${i}`;
        if (!p.cards[cid]) p.cards[cid] = newCard(cid);
      });
    });
    addActivity('lessons', 20 + s.first * 3);
  };

  // ---------- lance do aluno ----------
  const onMove = (orig: string, dest: string, promotion?: string) => {
    if (phase !== 'await' || !frame.askMove) return;
    const c = new Chess(frame.beforeAsk);
    let m: Move;
    try {
      m = c.move({ from: orig, to: dest, promotion });
    } catch {
      setFen(frame.beforeAsk);
      return;
    }
    const acceptedSans = frame.accepted.map((a) => new Chess(frame.beforeAsk).move(a).san);
    const isMain = m.san === frame.askMove.san;
    const isAlt = !isMain && acceptedSans.includes(m.san);
    if (isMain || isAlt) {
      setFen(m.after);
      setLastMove([m.from, m.to]);
      setBadges([{ square: m.to, kind: 'correct' }]);
      playSound(soundForMove(m));
      later(120, () => playSound('correct'));
      if (!score.current.seen.has(idx)) {
        score.current.seen.add(idx);
        score.current.total++;
        if (mistakes === 0 && hint === 0) score.current.first++;
      }
      setFeedback({ kind: 'ok', text: step.ok ?? PRAISE[Math.floor(Math.random() * PRAISE.length)] });
      setPhase('solved');
      let t = 650;
      if (isAlt && frame.replyMove) {
        // alternativa aceita, mas a lição segue pela linha principal
        later(t, () => {
          setFen(frame.afterAsk!);
          setLastMove([frame.askMove!.from, frame.askMove!.to]);
          setBadges([]);
        });
        t += 600;
      }
      if (frame.replyMove) {
        const r = frame.replyMove;
        later(t, () => {
          setFen(r.after);
          setLastMove([r.from, r.to]);
          setBadges([]);
          playSound(soundForMove(r));
        });
        t += 500;
      }
      if (!step.ok && idx < frames.length - 1) later(t + 450, () => go(idx + 1, 'fwd'));
      return;
    }
    // errou
    setFen(m.after);
    setLastMove([m.from, m.to]);
    setBadges([{ square: m.to, kind: 'incorrect' }]);
    playSound(soundForMove(m));
    later(100, () => playSound('incorrect'));
    const why = step.why?.[m.san] ?? step.why?.[m.san.replace(/[+#]/g, '')];
    setFeedback({ kind: 'bad', text: why ?? 'Não é esse lance. Tente de novo!' });
    const n = mistakes + 1;
    setMistakes(n);
    if (n >= 2) setHint((h) => Math.max(h, 1));
    later(800, () => {
      setFen(frame.beforeAsk);
      setLastMove(frame.lastBeforeAsk);
      setBadges([]);
    });
  };

  const showSolution = () => {
    if (!frame.askMove) return;
    setHint(3);
    score.current.seen.add(idx);
    score.current.total++;
    const m = frame.askMove;
    setFen(m.after);
    setLastMove([m.from, m.to]);
    playSound(soundForMove(m));
    setFeedback({ kind: 'ok', text: `A solução é ${m.san}. ${step.ok ?? ''}` });
    setPhase('solved');
    if (frame.replyMove) {
      const r = frame.replyMove;
      later(700, () => {
        setFen(r.after);
        setLastMove([r.from, r.to]);
        playSound(soundForMove(r));
      });
    }
  };

  // teclado: → próximo, ← anterior
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && (phase === 'show' || phase === 'solved')) next();
      if (e.key === 'ArrowLeft' && phase !== 'complete') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const chess = useMemo(() => new Chess(fen), [fen]);
  const dests = useMemo(() => (phase === 'await' ? destsOf(new Chess(frame.beforeAsk)) : new Map()), [phase, frame]);
  const turn = new Chess(frame.beforeAsk).turn();
  const orientation = frame.orientation ?? (lesson.side === 'b' ? 'black' : 'white');

  const shapes: Shape[] = useMemo(() => {
    const s = phase === 'complete' ? [] : parseShapes(step.shapes);
    if (phase === 'await' && frame.askMove && hint >= 1) {
      s.push({ orig: frame.askMove.from, brush: 'green' });
      if (hint >= 2) s.push({ orig: frame.askMove.from, dest: frame.askMove.to, brush: 'green' });
    }
    return s;
  }, [step, phase, hint, frame]);

  // título do capítulo atual
  let section = '';
  for (let i = idx; i >= 0; i--)
    if (lesson.steps[i].section) {
      section = lesson.steps[i].section!;
      break;
    }

  const pct = phase === 'complete' ? 100 : Math.round(((idx + (phase === 'solved' || phase === 'show' ? 1 : 0)) / frames.length) * 100);

  return (
    <div className="study">
      <div>
        <BoardArea
          fen={fen}
          orientation={orientation}
          movable={phase === 'await' ? (turn === 'w' ? 'white' : 'black') : null}
          dests={dests}
          lastMove={lastMove}
          check={checkSquare(chess)}
          shapes={shapes}
          badges={badges}
          onMove={onMove}
        />
        {openingName && <div className="opening-name">{openingName}</div>}
      </div>
      <div className="panel">
        <div className="panel-head">
          <div className="row" style={{ gap: 6 }}>
            <button className="icon-btn" onClick={() => back('/plano')} title="Voltar">
              <IconBack />
            </button>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="bold" style={{ fontSize: '1.05rem', lineHeight: 1.2 }}>
                {lesson.title}
              </div>
              <div className="row" style={{ gap: 6, marginTop: 3 }}>
                <span className={'pill ' + lesson.school}>{SCHOOL_NAMES[lesson.school]}</span>
                <span className="pill">{KIND_NAMES[lesson.kind]}</span>
                {lesson.eco && <span className="pill">{lesson.eco}</span>}
              </div>
            </div>
          </div>
          <div className="progress-bar" style={{ marginTop: 10 }}>
            <div style={{ width: `${pct}%` }} />
          </div>
          {section && phase !== 'complete' && (
            <div className="small muted" style={{ marginTop: 6, fontWeight: 700 }}>
              {section} · passo {idx + 1}/{frames.length}
            </div>
          )}
        </div>
        <div className="panel-body">
          {phase === 'complete' ? (
            <Complete lesson={lesson} score={score.current} />
          ) : (
            <>
              <div className="coach">
                <div className="coach-avatar">
                  <PieceIcon piece={lesson.side === 'b' ? 'bN' : 'wN'} size={38} />
                </div>
                <div className={'bubble' + (feedback ? (feedback.kind === 'ok' ? ' ok' : ' bad') : '')}>
                  {step.say ? <RichText text={step.say} /> : <p>{phase === 'await' ? 'Encontre o melhor lance.' : ''}</p>}
                  {feedback && (
                    <div className={'feedback ' + feedback.kind}>
                      {feedback.kind === 'ok' ? '✓' : '✗'} <span style={{ flex: 1 }}><RichText text={feedback.text} /></span>
                    </div>
                  )}
                </div>
              </div>
              {phase === 'await' && (
                <div className="your-turn">
                  <span className={'turn-dot ' + turn} /> Sua vez: {turn === 'w' ? 'brancas' : 'pretas'} jogam
                </div>
              )}
              {phase === 'await' && hint >= 1 && step.hint && (
                <div className="card mt small" style={{ background: '#2e2c29' }}>
                  <b>Dica:</b> <RichText text={step.hint} />
                </div>
              )}
            </>
          )}
        </div>
        {phase !== 'complete' && (
          <div className="panel-foot">
            <button className="btn btn-small" onClick={prev} disabled={idx === 0} title="Anterior (←)">
              <IconLeft width={18} height={18} />
            </button>
            {phase === 'await' && (
              <>
                <button className="btn btn-small" onClick={() => setHint((h) => Math.min(2, h + 1))} title="Dica">
                  <IconBulb width={18} height={18} /> Dica
                </button>
                {(mistakes >= 2 || hint >= 2) && (
                  <button className="btn btn-small" onClick={showSolution}>
                    Solução
                  </button>
                )}
              </>
            )}
            <div className="spacer" />
            <button
              className="btn btn-primary"
              style={{ padding: '10px 20px', fontSize: '1rem' }}
              onClick={next}
              disabled={phase === 'await' || phase === 'anim'}
            >
              {idx === frames.length - 1 ? (
                <>
                  Concluir <IconCheck width={18} height={18} />
                </>
              ) : (
                <>
                  Próximo <IconRight width={18} height={18} />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Complete({
  lesson,
  score,
}: {
  lesson: Lesson;
  score: { first: number; total: number };
}) {
  // o progresso já registra esta lição como concluída: o próximo passo é calculado de novo
  const next = nextStep(useProgress((s) => s));
  const lines = lesson.lines ?? [];
  return (
    <div className="lesson-complete">
      <div className="big">🏆</div>
      <h2>Lição concluída!</h2>
      {score.total > 0 && (
        <p className="text-2">
          Você acertou <b>{score.first}</b> de <b>{score.total}</b> desafios de primeira.
        </p>
      )}
      {lines.length > 0 && (
        <div className="card mt" style={{ textAlign: 'left', background: '#2e2c29' }}>
          <div className="bold mb">Linhas adicionadas ao seu treino ({lines.length})</div>
          {lines.map((l, i) => (
            <div key={i} className="small text-2" style={{ marginBottom: 4 }}>
              • {l.name}
            </div>
          ))}
          <p className="small muted mt" style={{ marginBottom: 0 }}>
            Elas voltam para revisão em intervalos crescentes (repetição espaçada), até ficarem automáticas.
          </p>
        </div>
      )}
      {(lesson.practice ?? []).length > 0 && (
        <div className="card mt" style={{ textAlign: 'left', background: '#2e2c29' }}>
          <div className="bold">Pratique contra o computador</div>
          {lesson.practice!.map((pr, i) => (
            <button
              key={i}
              className="btn btn-small btn-block mt"
              style={{ marginTop: 8 }}
              onClick={() =>
                navigate(`/analise?fen=${encodeURIComponent(pr.fen)}&jogar=${pr.side}&meta=${pr.goal}&titulo=${encodeURIComponent(pr.title)}`)
              }
            >
              {pr.title}
            </button>
          ))}
        </div>
      )}
      <div className="grid mt" style={{ gap: 10 }}>
        {lines.length > 0 && (
          <button className="btn btn-primary btn-block" onClick={() => navigate(`/treino?licao=${lesson.id}`)}>
            Treinar as linhas agora
          </button>
        )}
        {next && (
          <button className={'btn btn-block' + (lines.length ? '' : ' btn-primary')} onClick={() => navigate(next.href)}>
            Continuar a trilha: {next.title}
          </button>
        )}
        <button className="btn btn-block btn-ghost" onClick={() => navigate('/plano')}>
          Ver a trilha
        </button>
      </div>
    </div>
  );
}

export { FigMove };
