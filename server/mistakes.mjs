// "Aprenda com seus erros": analisa as últimas partidas com o Stockfish e guarda
// as posições em que o seu lance perdeu muito em relação ao melhor lance.
import { Chess } from 'chess.js';
import { db } from './db.mjs';
import { UciEngine } from './engine.mjs';

export const mistakesState = { running: false, message: '' };

export function mistakeCount() {
  return db.prepare('SELECT COUNT(*) AS n FROM mistakes').get().n;
}

export function nextMistake() {
  const r = db.prepare('SELECT * FROM mistakes ORDER BY seen ASC, RANDOM() LIMIT 1').get();
  if (!r) return null;
  db.prepare('UPDATE mistakes SET seen = seen + 1 WHERE id = ?').run(r.id);
  return { id: String(r.id), fen: r.fen, moves: r.best, alts: r.alts ?? '', rating: 1200, url: r.game_url, played: r.played, pre: false };
}

export function analyzeMistakes(limit = 40, depth = Number(process.env.ANALYSIS_DEPTH || 10)) {
  if (mistakesState.running) throw new Error('Análise já em andamento');
  const games = db
    .prepare("SELECT url, color, pgn FROM games WHERE analyzed = 0 AND time_class IN ('blitz','rapid','daily') AND pgn != '' ORDER BY end_time DESC LIMIT ?")
    .all(limit);
  if (!games.length) throw new Error('Nenhuma partida nova para analisar (importe suas partidas primeiro).');
  mistakesState.running = true;
  mistakesState.message = 'iniciando o Stockfish…';
  (async () => {
    const eng = new UciEngine();
    let found = 0;
    try {
      await eng.ready();
      const ins = db.prepare(
        'INSERT OR IGNORE INTO mistakes (game_url, ply, fen, best, alts, played, drop_cp, created) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      );
      const mark = db.prepare('UPDATE games SET analyzed = 1 WHERE url = ?');
      for (let gi = 0; gi < games.length; gi++) {
        const g = games[gi];
        mistakesState.message = `partida ${gi + 1}/${games.length} · ${found} erros encontrados`;
        const c = new Chess();
        try {
          c.loadPgn(g.pgn);
        } catch {
          mark.run(g.url);
          continue;
        }
        const hist = c.history({ verbose: true });
        // avaliação de cada posição (do ponto de vista de quem joga)
        const evals = [];
        for (let i = 0; i <= hist.length; i++) {
          const fen = i < hist.length ? hist[i].before : hist[hist.length - 1]?.after;
          if (!fen) break;
          const probe = new Chess(fen);
          if (probe.isGameOver()) {
            evals.push({ score: probe.isCheckmate() ? -10000 : 0, best: null });
            continue;
          }
          const r = await eng.analyse(fen, depth);
          evals.push({ score: r.lines[0]?.score ?? 0, best: r.best });
        }
        const cands = [];
        for (let i = 8; i < hist.length; i++) {
          const mv = hist[i];
          if (mv.color !== g.color) continue;
          const before = evals[i]?.score;
          const after = evals[i + 1] ? -evals[i + 1].score : null;
          if (before === undefined || after === null) continue;
          const drop = before - after;
          const bestUci = evals[i].best;
          const playedUci = mv.from + mv.to + (mv.promotion ?? '');
          if (drop >= 250 && before > -250 && after < 200 && bestUci && bestUci !== playedUci) cands.push({ i, drop, fen: mv.before, best: bestUci, played: mv.san });
        }
        cands.sort((a, b) => b.drop - a.drop);
        for (const m of cands.slice(0, 3)) {
          // lances aceitos: o melhor e os que ficam a no máximo 80 centipeões dele
          const r = await eng.analyse(m.fen, depth + 2, 5);
          const [a] = r.lines;
          if (!a) continue;
          const ok = r.lines.filter((l, k) => k > 0 && l.score >= a.score - 80).map((l) => l.move);
          ins.run(g.url, m.i, m.fen, a.move, ok.join(' '), m.played, Math.round(m.drop), Date.now());
          found++;
        }
        mark.run(g.url);
      }
      mistakesState.message = `concluído: ${found} posições novas para treinar`;
    } catch (e) {
      mistakesState.message = `erro: ${e.message}`;
    } finally {
      eng.quit();
      mistakesState.running = false;
    }
  })();
}
