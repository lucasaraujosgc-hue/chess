// Banco SQLite embutido no Node (node:sqlite) — nada para instalar.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

export const DATA_DIR = process.env.DATA_DIR || join(process.cwd(), 'data');
mkdirSync(DATA_DIR, { recursive: true });

export const db = new DatabaseSync(join(DATA_DIR, 'academia.db'));
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA synchronous = NORMAL;
  CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS puzzles (
    id TEXT PRIMARY KEY, fen TEXT NOT NULL, moves TEXT NOT NULL, rating INTEGER NOT NULL,
    popularity INTEGER, plays INTEGER, themes TEXT, url TEXT
  );
  CREATE INDEX IF NOT EXISTS puzzles_rating ON puzzles(rating);
  CREATE TABLE IF NOT EXISTS games (
    url TEXT PRIMARY KEY, end_time INTEGER, time_class TEXT, rated INTEGER, color TEXT,
    outcome TEXT, my_result TEXT, opp_result TEXT, my_rating INTEGER, opp_rating INTEGER,
    opening TEXT, eco TEXT, pgn TEXT, analyzed INTEGER DEFAULT 0
  );
  CREATE INDEX IF NOT EXISTS games_end ON games(end_time);
  CREATE TABLE IF NOT EXISTS archives (url TEXT PRIMARY KEY, done INTEGER, fetched_at INTEGER);
  CREATE TABLE IF NOT EXISTS mistakes (
    id INTEGER PRIMARY KEY AUTOINCREMENT, game_url TEXT, ply INTEGER, fen TEXT, best TEXT, alts TEXT,
    played TEXT, drop_cp INTEGER, created INTEGER, seen INTEGER DEFAULT 0,
    UNIQUE(game_url, ply)
  );
`);

export function kvGet(k, fallback = null) {
  const r = db.prepare('SELECT v FROM kv WHERE k = ?').get(k);
  if (!r) return fallback;
  try {
    return JSON.parse(r.v);
  } catch {
    return fallback;
  }
}
export function kvSet(k, v) {
  db.prepare('INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v').run(k, JSON.stringify(v));
}
