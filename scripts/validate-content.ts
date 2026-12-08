// Valida todo o conteúdo: lances legais, FENs válidos, linhas de treino,
// partidas, puzzles e referências do plano. Uso: npm run validate
import { Chess } from 'chess.js';
import { LESSONS, GAMES, PUZZLES, PLAN } from '../src/content/index';
import { buildFrames } from '../src/chess/lessonFrames';
import { parseMoves } from '../src/chess/util';

let errors = 0;
let warnings = 0;
const err = (m: string) => {
  errors++;
  console.error('✗ ' + m);
};
const warn = (m: string) => {
  warnings++;
  console.warn('! ' + m);
};

const ids = new Set<string>();
for (const l of LESSONS) {
  if (ids.has(l.id)) err(`id de lição repetido: ${l.id}`);
  ids.add(l.id);
  try {
    const frames = buildFrames(l);
    // mates anunciados devem ser mates
    l.steps.forEach((st, i) => {
      const f = frames[i];
      const asks = st.ask === undefined ? [] : Array.isArray(st.ask) ? st.ask : [st.ask];
      for (const a of asks) {
        if (a.includes('#')) {
          const c = new Chess(f.beforeAsk);
          c.move(a);
          if (!c.isCheckmate()) err(`${l.id} passo ${i + 1}: "${a}" não é mate`);
        }
      }
      const plays = st.play === undefined ? [] : Array.isArray(st.play) ? st.play : [st.play];
      if (plays.some((p) => p.includes('#'))) {
        const c = new Chess(f.before);
        for (const p of plays) c.move(p);
        if (!c.isCheckmate()) err(`${l.id} passo ${i + 1}: sequência termina com # mas não é mate`);
      }
      for (const sh of st.shapes ?? []) {
        if (!/^([a-h][1-8]){1,2}(:[ogrby])?$/.test(sh)) err(`${l.id} passo ${i + 1}: forma inválida "${sh}"`);
      }
      if (st.reply && !st.ask) err(`${l.id} passo ${i + 1}: reply sem ask`);
      // textos com {lance} — confere só a sintaxe básica
      const txt = (st.say ?? '') + (st.ok ?? '') + (st.hint ?? '');
      for (const m of txt.matchAll(/\{([^}]+)\}/g)) {
        for (const tok of m[1].split(/\s+/)) {
          const t = tok.replace(/^\d+\.(\.\.)?/, '').replace(/^\.\.\./, '');
          const SAN = '([KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?|O-O(-O)?)[+#]?[!?]*';
          if (t && !new RegExp(`^${SAN}(–[a-h][1-8](\/[a-h][1-8])?)*$`).test(t))
            warn(`${l.id} passo ${i + 1}: texto com lance estranho "{${m[1]}}"`);
        }
      }
    });
  } catch (e) {
    err(`${l.id}: ${(e as Error).message}`);
  }
  (l.lines ?? []).forEach((line, i) => {
    try {
      const c = new Chess(line.fen);
      const sans = parseMoves(line.moves);
      for (const s of sans) c.move(s);
      if (sans.length < 2) warn(`${l.id} linha ${i + 1} muito curta`);
      const startTurn = new Chess(line.fen).turn();
      if (line.side !== startTurn && sans.length < 2) warn(`${l.id} linha ${i + 1}: o aluno não joga nenhum lance`);
    } catch (e) {
      err(`${l.id} linha ${i + 1} (${line.name}): ${(e as Error).message}`);
    }
  });
  (l.practice ?? []).forEach((p, i) => {
    try {
      const c = new Chess(p.fen);
      if ((c.turn() === 'w' ? 'w' : 'b') !== p.side) warn(`${l.id} prática ${i + 1}: não é a vez do aluno`);
    } catch (e) {
      err(`${l.id} prática ${i + 1}: FEN inválido`);
    }
  });
}

const gids = new Set<string>();
for (const g of GAMES) {
  if (gids.has(g.id)) err(`id de partida repetido: ${g.id}`);
  gids.add(g.id);
  try {
    const c = new Chess();
    const sans = parseMoves(g.moves);
    sans.forEach((s, i) => {
      try {
        c.move(s);
      } catch {
        throw new Error(`lance ${i + 1} ilegal: ${s} (FEN ${c.fen()})`);
      }
    });
    if (g.moves.includes('#') && !c.isCheckmate()) err(`${g.id}: termina com # mas não é mate`);
    for (const k of Object.keys(g.notes)) {
      const n = +k;
      if (n < 0 || n > sans.length) err(`${g.id}: nota no meio-lance ${n} fora da partida (${sans.length})`);
      if (g.notes[n].guess && n === 0) err(`${g.id}: guess no meio-lance 0`);
    }
  } catch (e) {
    err(`${g.id}: ${(e as Error).message}`);
  }
}

const pids = new Set<string>();
for (const p of PUZZLES) {
  if (pids.has(p.id)) err(`id de puzzle repetido: ${p.id}`);
  pids.add(p.id);
  try {
    const c = new Chess(p.fen);
    if (p.pre) c.move(p.pre);
    const sans = parseMoves(p.moves);
    sans.forEach((s) => c.move(s));
    if (sans[sans.length - 1].includes('#') && !c.isCheckmate()) err(`puzzle ${p.id}: termina com # mas não é mate`);
    if (sans.length % 2 === 0) warn(`puzzle ${p.id}: número par de lances (termina com lance do adversário)`);
  } catch (e) {
    err(`puzzle ${p.id}: ${(e as Error).message}`);
  }
}

for (const mod of PLAN) {
  for (const d of mod.days) {
    for (const it of d.items) {
      if (it.type === 'lesson' && !ids.has(it.id)) err(`plano: lição inexistente ${it.id}`);
      if (it.type === 'game' && !gids.has(it.id)) err(`plano: partida inexistente ${it.id}`);
    }
  }
}
const inPlan = new Set(PLAN.flatMap((m) => m.days.flatMap((d) => d.items.filter((i) => i.type === 'lesson').map((i) => (i as { id: string }).id))));
for (const l of LESSONS) if (!inPlan.has(l.id)) warn(`lição fora do plano: ${l.id}`);

console.log(
  `\n${LESSONS.length} lições, ${LESSONS.reduce((a, l) => a + l.steps.length, 0)} passos, ${LESSONS.reduce((a, l) => a + (l.lines?.length ?? 0), 0)} linhas de treino, ${GAMES.length} partidas, ${PUZZLES.length} puzzles, ${PLAN.reduce((a, m) => a + m.days.length, 0)} dias no plano.`,
);
console.log(errors ? `${errors} erro(s), ${warnings} aviso(s)` : `OK (${warnings} aviso(s))`);
process.exit(errors ? 1 : 0);
