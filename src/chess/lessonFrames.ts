import { Chess, type Move } from 'chess.js';
import type { Lesson, Step } from '../content/types';
import { START_FEN } from './util';

export interface Frame {
  /** posição ao entrar no passo */
  before: string;
  lastBefore: [string, string] | null;
  /** lances demonstrados (play) */
  played: Move[];
  /** posição depois dos lances demonstrados (onde o aluno joga, se houver ask) */
  beforeAsk: string;
  lastBeforeAsk: [string, string] | null;
  askMove?: Move;
  accepted: string[];
  afterAsk?: string;
  replyMove?: Move;
  /** posição final do passo */
  after: string;
  lastAfter: [string, string] | null;
  orientation?: 'white' | 'black';
}

const list = (x?: string | string[]) => (x === undefined ? [] : Array.isArray(x) ? x : [x]);

/** Pré-calcula as posições de cada passo da lição (lança erro se algum lance for ilegal). */
export function buildFrames(lesson: Pick<Lesson, 'fen' | 'steps' | 'side'>): Frame[] {
  let chess = new Chess(lesson.fen ?? START_FEN);
  let last: [string, string] | null = null;
  let orientation: 'white' | 'black' | undefined = lesson.side === 'b' ? 'black' : 'white';
  const frames: Frame[] = [];
  lesson.steps.forEach((step: Step, i) => {
    if (step.fen) {
      try {
        chess = new Chess(step.fen);
      } catch (e) {
        throw new Error(`Passo ${i + 1}: FEN inválido (${step.fen}): ${(e as Error).message}`);
      }
      last = null;
    }
    if (step.orientation) orientation = step.orientation;
    const before = chess.fen();
    const lastBefore = last;
    const played: Move[] = [];
    for (const san of list(step.play)) {
      let m: Move;
      try {
        m = chess.move(san);
      } catch {
        throw new Error(`Passo ${i + 1}: lance demonstrado ilegal "${san}" em ${chess.fen()}`);
      }
      played.push(m);
      last = [m.from, m.to];
    }
    const beforeAsk = chess.fen();
    const lastBeforeAsk = last;
    let askMove: Move | undefined;
    let afterAsk: string | undefined;
    let replyMove: Move | undefined;
    const accepted = list(step.ask);
    if (accepted.length) {
      // todas as alternativas precisam ser legais
      for (const alt of accepted) {
        const t = new Chess(beforeAsk);
        try {
          t.move(alt);
        } catch {
          throw new Error(`Passo ${i + 1}: lance pedido ilegal "${alt}" em ${beforeAsk}`);
        }
      }
      askMove = chess.move(accepted[0]);
      last = [askMove.from, askMove.to];
      afterAsk = chess.fen();
      if (step.reply) {
        try {
          replyMove = chess.move(step.reply);
        } catch {
          throw new Error(`Passo ${i + 1}: resposta ilegal "${step.reply}" em ${chess.fen()}`);
        }
        last = [replyMove.from, replyMove.to];
      }
    } else if (step.reply) {
      throw new Error(`Passo ${i + 1}: "reply" sem "ask"`);
    }
    frames.push({
      before,
      lastBefore,
      played,
      beforeAsk,
      lastBeforeAsk,
      askMove,
      accepted,
      afterAsk,
      replyMove,
      after: chess.fen(),
      lastAfter: last,
      orientation,
    });
  });
  return frames;
}
