// Importação das partidas pela API pública do Chess.com (https://api.chess.com/pub/...).
// Não precisa de senha: os dados de partidas são públicos.
import { db, kvGet, kvSet } from './db.mjs';

const UA = `academia-xadrez/1.0 (self-hosted; ${process.env.CHESSCOM_CONTACT || 'uso pessoal'})`;
const DRAW = new Set(['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient']);

export const importState = { running: false, message: '', username: kvGet('chesscom.username'), lastImport: kvGet('chesscom.lastImport') };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
    if (res.status === 429) {
      await sleep(2000 * (i + 1));
      continue;
    }
    if (res.status === 404) throw new Error('Usuário não encontrado no Chess.com');
    if (!res.ok) throw new Error(`Chess.com respondeu HTTP ${res.status}`);
    return res.json();
  }
  throw new Error('Chess.com está limitando as requisições; tente mais tarde.');
}

/** "https://www.chess.com/openings/Sicilian-Defense-Najdorf-Variation-6.Be3" -> "Sicilian Defense Najdorf Variation" */
export function openingFromUrl(u) {
  if (!u) return '';
  const slug = decodeURIComponent(u.split('/openings/')[1] ?? '');
  const words = [];
  for (const t of slug.split('-')) {
    if (/^\d/.test(t) || t.includes('.')) break;
    words.push(t);
  }
  return words.join(' ');
}

/** Agrupa pela "família": até a primeira palavra-chave (Game, Defense, Opening, Gambit, Attack, System). */
export function family(name) {
  const w = name.split(' ');
  const keys = ['Game', 'Defense', 'Opening', 'Gambit', 'Attack', 'System'];
  for (let i = 0; i < w.length && i < 5; i++) if (keys.includes(w[i])) return w.slice(0, i + 1).join(' ');
  return w.slice(0, 3).join(' ');
}

export async function importGames(username) {
  if (importState.running) throw new Error('Importação já em andamento');
  const user = username.trim().toLowerCase();
  if (!/^[a-z0-9_-]{2,40}$/.test(user)) throw new Error('Usuário inválido');
  importState.running = true;
  importState.message = 'buscando arquivos mensais…';
  (async () => {
    try {
      if (importState.username && importState.username !== user) {
        db.exec('DELETE FROM games; DELETE FROM archives; DELETE FROM mistakes;');
      }
      importState.username = user;
      kvSet('chesscom.username', user);
      const { archives } = await getJson(`https://api.chess.com/pub/player/${user}/games/archives`);
      const done = new Set(db.prepare('SELECT url FROM archives WHERE done = 1').all().map((r) => r.url));
      const insert = db.prepare(`INSERT OR REPLACE INTO games
        (url, end_time, time_class, rated, color, outcome, my_result, opp_result, my_rating, opp_rating, opening, eco, pgn, analyzed)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, COALESCE((SELECT analyzed FROM games WHERE url = ?), 0))`);
      const markArchive = db.prepare('INSERT OR REPLACE INTO archives (url, done, fetched_at) VALUES (?, ?, ?)');
      const now = new Date();
      const currentMonth = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
      let n = 0;
      for (let i = 0; i < archives.length; i++) {
        const url = archives[i];
        if (done.has(url)) continue;
        importState.message = `mês ${i + 1}/${archives.length} (${url.split('/games/')[1]}) · ${n} partidas novas`;
        const data = await getJson(url);
        db.exec('BEGIN');
        for (const g of data.games ?? []) {
          if (g.rules !== 'chess') continue;
          const white = g.white?.username?.toLowerCase() === user;
          const me = white ? g.white : g.black;
          const opp = white ? g.black : g.white;
          const outcome = me.result === 'win' ? 'win' : DRAW.has(me.result) ? 'draw' : 'loss';
          insert.run(
            g.url,
            g.end_time ?? 0,
            g.time_class ?? '',
            g.rated ? 1 : 0,
            white ? 'w' : 'b',
            outcome,
            me.result ?? '',
            opp?.result ?? '',
            me.rating ?? 0,
            opp?.rating ?? 0,
            openingFromUrl(g.eco),
            /\[ECO "([^"]+)"\]/.exec(g.pgn ?? '')?.[1] ?? '',
            g.pgn ?? '',
            g.url,
          );
          n++;
        }
        db.exec('COMMIT');
        markArchive.run(url, url.endsWith(currentMonth) ? 0 : 1, Date.now());
        await sleep(250);
      }
      importState.lastImport = Date.now();
      kvSet('chesscom.lastImport', importState.lastImport);
      importState.message = `concluído: ${n} partidas novas`;
    } catch (e) {
      try {
        db.exec('ROLLBACK');
      } catch {}
      importState.message = `erro: ${e.message}`;
    } finally {
      importState.running = false;
    }
  })();
}

export function gameCount() {
  return db.prepare('SELECT COUNT(*) AS n FROM games').get().n;
}

export function stats() {
  const total = gameCount();
  const byClassRows = db.prepare('SELECT time_class AS c, COUNT(*) AS n FROM games GROUP BY time_class ORDER BY n DESC').all();
  const byClass = Object.fromEntries(byClassRows.map((r) => [r.c, r.n]));
  const res = db.prepare("SELECT outcome, COUNT(*) AS n FROM games GROUP BY outcome").all();
  const results = { win: 0, draw: 0, loss: 0 };
  for (const r of res) results[r.outcome] = r.n;
  const losses = Object.fromEntries(
    db.prepare("SELECT my_result AS r, COUNT(*) AS n FROM games WHERE outcome = 'loss' GROUP BY my_result").all().map((r) => [r.r, r.n]),
  );
  const wins = Object.fromEntries(
    db.prepare("SELECT opp_result AS r, COUNT(*) AS n FROM games WHERE outcome = 'win' GROUP BY opp_result").all().map((r) => [r.r, r.n]),
  );
  const openings = (color) => {
    const rows = db.prepare('SELECT opening, outcome FROM games WHERE color = ? AND opening != \'\'').all(color);
    const m = new Map();
    for (const r of rows) {
      const f = family(r.opening);
      const o = m.get(f) ?? { name: f, games: 0, win: 0, draw: 0, loss: 0 };
      o.games++;
      o[r.outcome]++;
      m.set(f, o);
    }
    return [...m.values()].sort((a, b) => b.games - a.games).slice(0, 15);
  };
  const mainClass = byClassRows[0]?.c ?? 'blitz';
  const ratingRows = db.prepare('SELECT end_time AS t, my_rating AS r FROM games WHERE time_class = ? AND rated = 1 ORDER BY end_time').all(mainClass);
  const step = Math.max(1, Math.floor(ratingRows.length / 150));
  const rating = ratingRows.filter((_, i) => i % step === 0 || i === ratingRows.length - 1).map((r) => ({ t: r.t, r: r.r, c: mainClass }));
  return {
    username: importState.username,
    total,
    byClass,
    results,
    losses,
    wins,
    openingsWhite: openings('w'),
    openingsBlack: openings('b'),
    rating,
    timeClass: mainClass,
  };
}
