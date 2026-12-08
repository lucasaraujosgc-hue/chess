// Servidor da Academia de Xadrez: serve o PWA (pasta dist) e a API.
//   PORT            porta HTTP (padrão 8080)
//   APP_PASSWORD    senha para sincronizar/usar a API (recomendado na VPS)
//   DATA_DIR        onde fica o banco SQLite (padrão ./data)
//   CHESSCOM_CONTACT  e-mail/contato enviado no User-Agent para a API do Chess.com
//   STOCKFISH_PATH  binário nativo do Stockfish (opcional; senão usa o WASM do npm)
import express from 'express';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { db, kvGet, kvSet } from './db.mjs';
import { mergeProgress } from './progress.mjs';
import { importGames, importState, gameCount, stats } from './chesscom.mjs';
import { analyzeMistakes, mistakesState, mistakeCount, nextMistake } from './mistakes.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');
const PORT = Number(process.env.PORT || 8080);
// No Docker precisa ser 0.0.0.0; rodando direto na VPS, use HOST=127.0.0.1 atrás do proxy HTTPS
const HOST = process.env.HOST || '0.0.0.0';
const PASSWORD = process.env.APP_PASSWORD || '';
const VERSION = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version;

// token = sha256(senha + sal); o sal é gerado uma vez e guardado no banco
let salt = kvGet('auth.salt');
if (!salt) {
  salt = randomBytes(16).toString('hex');
  kvSet('auth.salt', salt);
}
const TOKEN = PASSWORD ? createHash('sha256').update(`${PASSWORD}:${salt}`).digest('hex') : '';

function isAuthed(req) {
  if (!PASSWORD) return true;
  const h = req.get('authorization') ?? '';
  const t = h.startsWith('Bearer ') ? h.slice(7) : '';
  if (t.length !== TOKEN.length) return false;
  return timingSafeEqual(Buffer.from(t), Buffer.from(TOKEN));
}
function requireAuth(req, res, next) {
  if (isAuthed(req)) return next();
  res.status(401).json({ error: 'Senha necessária' });
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '8mb' }));

// ---------------- API ----------------
const api = express.Router();

api.get('/status', (req, res) => {
  const puzzles = db.prepare('SELECT COUNT(*) AS n FROM puzzles').get().n;
  res.json({
    ok: true,
    version: VERSION,
    authRequired: !!PASSWORD,
    authed: isAuthed(req),
    puzzles,
    chesscom: {
      username: importState.username,
      games: gameCount(),
      importing: importState.running,
      lastImport: importState.lastImport,
      message: importState.message,
    },
    mistakes: { count: mistakeCount(), running: mistakesState.running, message: mistakesState.message },
  });
});

const attempts = new Map();
api.post('/login', (req, res) => {
  if (!PASSWORD) return res.json({ token: '' });
  const ip = req.ip ?? 'x';
  const a = attempts.get(ip) ?? { n: 0, t: Date.now() };
  if (Date.now() - a.t > 15 * 60 * 1000) Object.assign(a, { n: 0, t: Date.now() });
  if (a.n >= 10) return res.status(429).json({ error: 'Muitas tentativas. Aguarde 15 minutos.' });
  const ok = typeof req.body?.password === 'string' && req.body.password === PASSWORD;
  if (!ok) {
    a.n++;
    attempts.set(ip, a);
    return res.status(401).json({ error: 'Senha incorreta' });
  }
  attempts.delete(ip);
  res.json({ token: TOKEN });
});

api.get('/progress', requireAuth, (_req, res) => {
  res.json(kvGet('progress', null) ?? {});
});
api.put('/progress', requireAuth, (req, res) => {
  const incoming = req.body;
  if (!incoming || typeof incoming !== 'object' || incoming.v !== 1) return res.status(400).json({ error: 'Progresso inválido' });
  const merged = mergeProgress(kvGet('progress', null), incoming);
  kvSet('progress', merged);
  res.json(merged);
});

// puzzles importados da base do Lichess
const countWindow = db.prepare('SELECT COUNT(*) AS n FROM puzzles WHERE rating BETWEEN ? AND ?');
const pickWindow = db.prepare('SELECT * FROM puzzles WHERE rating BETWEEN ? AND ? ORDER BY rating LIMIT 1 OFFSET ?');
const countTheme = db.prepare("SELECT COUNT(*) AS n FROM puzzles WHERE rating BETWEEN ? AND ? AND (' ' || themes || ' ') LIKE ?");
const pickTheme = db.prepare("SELECT * FROM puzzles WHERE rating BETWEEN ? AND ? AND (' ' || themes || ' ') LIKE ? ORDER BY rating LIMIT 1 OFFSET ?");
api.get('/puzzles/next', requireAuth, (req, res) => {
  const r = Math.max(400, Math.min(3000, Number(req.query.rating) || 1000));
  const theme = typeof req.query.theme === 'string' && /^[a-zA-Z0-9]+$/.test(req.query.theme) ? req.query.theme : null;
  for (const w of [100, 200, 400, 800, 3000]) {
    const lo = r - w;
    const hi = r + w;
    const n = theme ? countTheme.get(lo, hi, `% ${theme} %`).n : countWindow.get(lo, hi).n;
    if (n > 0) {
      const off = Math.floor(Math.random() * n);
      const p = theme ? pickTheme.get(lo, hi, `% ${theme} %`, off) : pickWindow.get(lo, hi, off);
      return res.json(p);
    }
  }
  res.status(404).json({ error: 'Nenhum puzzle importado' });
});
api.get('/puzzles/:id', requireAuth, (req, res) => {
  const p = db.prepare('SELECT * FROM puzzles WHERE id = ?').get(req.params.id);
  if (!p) return res.status(404).json({ error: 'Puzzle não encontrado' });
  res.json(p);
});

// Chess.com
api.post('/chesscom/import', requireAuth, async (req, res) => {
  try {
    await importGames(String(req.body?.username ?? ''));
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});
api.get('/chesscom/stats', requireAuth, (_req, res) => {
  res.json(stats());
});

// erros das suas partidas
api.post('/mistakes/analyze', requireAuth, (req, res) => {
  try {
    analyzeMistakes(Math.max(5, Math.min(200, Number(req.body?.limit) || 40)));
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});
api.get('/mistakes/next', requireAuth, (_req, res) => {
  const m = nextMistake();
  if (!m) return res.status(404).json({ error: 'Nenhum erro analisado ainda' });
  res.json(m);
});

api.use((_req, res) => res.status(404).json({ error: 'Rota não encontrada' }));
app.use('/api', api);

// ---------------- PWA ----------------
if (!existsSync(join(DIST, 'index.html'))) {
  console.warn('Pasta dist/ não encontrada. Rode "npm run build" antes de "npm start".');
}
app.use(
  express.static(DIST, {
    index: 'index.html',
    setHeaders(res, path) {
      if (path.endsWith('sw.js') || path.endsWith('index.html') || path.endsWith('.webmanifest')) {
        res.setHeader('Cache-Control', 'no-cache');
      } else if (path.includes(`${join('dist', 'assets')}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=86400');
      }
      if (path.endsWith('.wasm')) res.setHeader('Content-Type', 'application/wasm');
    },
  }),
);
app.use((_req, res) => res.sendFile(join(DIST, 'index.html')));

app.listen(PORT, HOST, () => {
  console.log(`Academia de Xadrez v${VERSION} em http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}`);
  console.log(PASSWORD ? 'Senha ativada (APP_PASSWORD).' : 'ATENÇÃO: sem senha (defina APP_PASSWORD para proteger a API).');
});
