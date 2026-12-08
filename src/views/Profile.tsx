import { useEffect, useState } from 'react';
import { useProgress, updateProgress, getProgress, replaceProgress, streakDays } from '../lib/store';
import { mergeProgress, normalize } from '../lib/progress-model';
import { api, currentStatus, login, onStatus, refreshStatus, syncNow, lastSyncAt, setToken, type ServerStatus } from '../lib/api';
import { navigate } from '../lib/router';
import { showToast } from '../lib/toast';
import { lessonById } from '../content';
import { IconKing, IconSearch, IconBook, IconPuzzle, IconDownload, IconCpu } from '../components/Icons';

interface OpeningStat {
  name: string;
  games: number;
  win: number;
  draw: number;
  loss: number;
}
interface Stats {
  username: string;
  total: number;
  byClass: Record<string, number>;
  results: { win: number; draw: number; loss: number };
  losses: Record<string, number>;
  wins: Record<string, number>;
  openingsWhite: OpeningStat[];
  openingsBlack: OpeningStat[];
  rating: { t: number; r: number; c: string }[];
  timeClass: string;
}

const LESSON_FOR: [RegExp, string, string][] = [
  // [padrão no nome (inglês, como no Chess.com), lição de brancas, lição de pretas]
  [/Two Knights|Fried Liver/i, 'dois-cavalos', 'dois-cavalos'],
  [/Italian|Giuoco/i, 'italiana', 'abertas-pretas'],
  [/Ruy Lopez|Spanish/i, 'ruy-lopez', 'abertas-pretas'],
  [/Scotch/i, 'escocesa', 'abertas-pretas'],
  [/King'?s Gambit/i, 'gambito-rei', 'abertas-pretas'],
  [/Sicilian/i, 'repertorio-brancas-e4', 'siciliana'],
  [/French/i, 'repertorio-brancas-e4', 'francesa'],
  [/Caro.?Kann/i, 'repertorio-brancas-e4', 'caro-kann'],
  [/Scandinavian|Center Counter/i, 'repertorio-brancas-e4', 'principios-abertura'],
  [/Alekhine/i, 'repertorio-brancas-e4', 'alekhine'],
  [/Pirc|Modern Defense/i, 'repertorio-brancas-e4', 'pirc-moderna'],
  [/Nimzo.?Indian/i, 'gambito-dama-recusado', 'nimzo-india'],
  [/Queen'?s Indian/i, 'gambito-dama-recusado', 'nimzo-india'],
  [/King'?s Indian Attack/i, 'kia', 'kid'],
  [/King'?s Indian/i, 'londres', 'kid'],
  [/Gr(ü|u)nfeld/i, 'londres', 'grunfeld'],
  [/Slav/i, 'gambito-dama-recusado', 'eslava'],
  [/Queen'?s Gambit/i, 'gambito-dama-recusado', 'gambito-dama-recusado'],
  [/London/i, 'londres', 'gambito-dama-recusado'],
  [/English/i, 'reti-inglesa', 'kid'],
  [/R(é|e)ti|Zukertort/i, 'reti-inglesa', 'gambito-dama-recusado'],
  [/Petrov|Russian/i, 'abertas-pretas', 'abertas-pretas'],
  [/Philidor/i, 'abertas-pretas', 'abertas-pretas'],
  [/Vienna|Bishop'?s Opening|Four Knights|Three Knights|Ponziani|Center Game|King'?s Pawn/i, 'italiana', 'abertas-pretas'],
  [/Queen'?s Pawn|Indian|Colle|Torre|Trompowsky/i, 'londres', 'gambito-dama-recusado'],
];

function lessonFor(name: string, color: 'w' | 'b') {
  for (const [re, w, b] of LESSON_FOR) if (re.test(name)) return color === 'w' ? w : b;
  return color === 'w' ? 'principios-abertura' : 'principios-abertura';
}

export default function Profile() {
  const p = useProgress((s) => s);
  const s = p.settings;
  const [status, setStatus] = useState<ServerStatus | null>(currentStatus());
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(s.chesscomUser);
  const [stats, setStats] = useState<Stats | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const off = onStatus(() => setStatus(currentStatus()));
    void refreshStatus();
    return () => {
      off();
    };
  }, []);
  const authed = !!status && (!status.authRequired || status.authed);
  useEffect(() => {
    if (authed && status?.chesscom.games) void api<Stats>('/chesscom/stats').then(setStats).catch(() => {});
  }, [authed, status?.chesscom.games]);

  // acompanha importação/análise em andamento
  useEffect(() => {
    if (!status?.chesscom.importing && !status?.mistakes.running) return;
    const t = window.setInterval(() => void refreshStatus(), 3000);
    return () => clearInterval(t);
  }, [status?.chesscom.importing, status?.mistakes.running]);

  const set = <K extends keyof typeof s>(k: K, v: (typeof s)[K]) =>
    updateProgress((d) => {
      d.settings[k] = v;
      d.settings.at = Date.now();
    });

  const importGames = async () => {
    if (!user.trim()) return;
    set('chesscomUser', user.trim());
    setBusy(true);
    try {
      await api('/chesscom/import', { method: 'POST', body: JSON.stringify({ username: user.trim() }) });
      showToast('Importação iniciada — pode levar alguns minutos.');
      await refreshStatus();
    } catch (e) {
      showToast((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const analyze = async () => {
    try {
      await api('/mistakes/analyze', { method: 'POST', body: JSON.stringify({ limit: 40 }) });
      showToast('Análise iniciada no servidor.');
      await refreshStatus();
    } catch (e) {
      showToast((e as Error).message);
    }
  };

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify(getProgress(), null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `academia-progresso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };
  const importProgress = (f: File) => {
    void f.text().then((t) => {
      try {
        replaceProgress(mergeProgress(getProgress(), normalize(JSON.parse(t))), true);
        showToast('Progresso importado e mesclado.');
      } catch {
        showToast('Arquivo inválido.');
      }
    });
  };

  const lessonsDone = Object.entries(p.lessons).filter(([k, v]) => v.done && !k.startsWith('game:')).length;
  const gamesDone = Object.entries(p.lessons).filter(([k, v]) => v.done && k.startsWith('game:')).length;

  return (
    <div style={{ maxWidth: 920 }}>
      <div className="page-title">
        <h1>Perfil</h1>
      </div>

      <div className="grid grid-3">
        <div className="stat">
          <div className="stat-v">{lessonsDone}</div>
          <div className="stat-l">lições concluídas</div>
        </div>
        <div className="stat">
          <div className="stat-v">{gamesDone}</div>
          <div className="stat-l">partidas estudadas</div>
        </div>
        <div className="stat">
          <div className="stat-v">{streakDays(p)}</div>
          <div className="stat-l">dias seguidos</div>
        </div>
      </div>

      <div className="section-title">Mais</div>
      <div className="grid grid-2" style={{ gap: 6 }}>
        <a className="list-item" href="#/finais">
          <div className="li-icon">
            <IconKing />
          </div>
          <div className="li-body">
            <div className="li-title">Finais</div>
            <div className="li-sub">Mates básicos, rei e peão, torres</div>
          </div>
        </a>
        <a className="list-item" href="#/analise">
          <div className="li-icon">
            <IconCpu />
          </div>
          <div className="li-body">
            <div className="li-title">Análise com Stockfish</div>
            <div className="li-sub">Cole o PGN de uma partida sua</div>
          </div>
        </a>
        <a className="list-item" href="#/explorador">
          <div className="li-icon">
            <IconSearch />
          </div>
          <div className="li-body">
            <div className="li-title">Explorador de aberturas</div>
            <div className="li-sub">~3.900 linhas com nome</div>
          </div>
        </a>
        <a className="list-item" href="#/treino">
          <div className="li-icon">
            <IconBook />
          </div>
          <div className="li-body">
            <div className="li-title">Treino de aberturas</div>
            <div className="li-sub">Repetição espaçada</div>
          </div>
        </a>
      </div>

      <div className="section-title">Suas partidas do Chess.com</div>
      <div className="card">
        {!status ? (
          <p className="small text-2" style={{ margin: 0 }}>
            Esta função usa o servidor da sua VPS (ele baixa as partidas pela API pública do Chess.com). Servidor não encontrado — veja o
            README para publicar o app.
          </p>
        ) : !authed ? (
          <p className="small text-2" style={{ margin: 0 }}>
            Entre com a senha (abaixo, em Sincronização) para usar esta função.
          </p>
        ) : (
          <>
            <div className="row row-wrap">
              <input type="text" placeholder="seu usuário no Chess.com" value={user} onChange={(e) => setUser(e.target.value)} style={{ flex: 1, minWidth: 180 }} />
              <button className="btn btn-primary" style={{ fontSize: '1rem', padding: '10px 16px' }} disabled={busy || status.chesscom.importing} onClick={importGames}>
                <IconDownload width={18} height={18} /> {status.chesscom.games ? 'Atualizar' : 'Importar'}
              </button>
            </div>
            <div className="small muted mt">
              {status.chesscom.importing
                ? `Importando… ${status.chesscom.message ?? ''}`
                : status.chesscom.games
                  ? `${status.chesscom.games.toLocaleString('pt-BR')} partidas de ${status.chesscom.username} · atualizado em ${new Date(status.chesscom.lastImport ?? 0).toLocaleString('pt-BR')}`
                  : 'Nenhuma partida importada ainda.'}
            </div>
            {stats && <ChessComStats stats={stats} />}
            {status.chesscom.games > 0 && (
              <div className="card mt" style={{ background: '#2e2c29' }}>
                <b>Aprenda com seus erros</b>
                <p className="small text-2">
                  O Stockfish do servidor analisa suas partidas recentes de blitz e transforma os lances em que você perdeu muito (blunders) em
                  puzzles para você resolver.
                </p>
                <div className="row row-wrap">
                  <button className="btn btn-small" disabled={status.mistakes.running} onClick={analyze}>
                    {status.mistakes.running ? 'Analisando…' : 'Analisar minhas últimas 40 partidas'}
                  </button>
                  {status.mistakes.count > 0 && (
                    <button className="btn btn-small btn-primary" style={{ fontSize: '0.9rem' }} onClick={() => navigate('/puzzles?fonte=meus')}>
                      <IconPuzzle width={18} height={18} /> Treinar {status.mistakes.count} erros
                    </button>
                  )}
                </div>
                {status.mistakes.message && <div className="tiny muted mt">{status.mistakes.message}</div>}
              </div>
            )}
          </>
        )}
      </div>

      <div className="section-title">Configurações</div>
      <div className="card">
        <Toggle label="Sons" checked={s.sound} onChange={(v) => set('sound', v)} />
        <div className="switch">
          <span>Volume</span>
          <input type="range" min={0} max={1} step={0.1} value={s.volume} onChange={(e) => set('volume', +e.target.value)} />
        </div>
        <div className="switch">
          <span>Velocidade da animação</span>
          <select value={s.animation} onChange={(e) => set('animation', +e.target.value)} style={{ width: 'auto' }}>
            <option value={0}>Sem animação</option>
            <option value={90}>Rápida</option>
            <option value={160}>Normal</option>
            <option value={260}>Lenta</option>
          </select>
        </div>
        <Toggle label="Coordenadas no tabuleiro" checked={s.coords} onChange={(v) => set('coords', v)} />
        <Toggle label="Mostrar lances legais (pontinhos)" checked={s.showDests} onChange={(v) => set('showDests', v)} />
        <Toggle label="Promover sempre a Dama" checked={s.autoQueen} onChange={(v) => set('autoQueen', v)} />
        <div className="switch">
          <span>Tempo de estudo por dia</span>
          <select value={s.sessionMinutes} onChange={(e) => set('sessionMinutes', +e.target.value)} style={{ width: 'auto' }}>
            <option value={15}>15 min</option>
            <option value={30}>30 min</option>
            <option value={45}>45 min</option>
            <option value={60}>60 min</option>
          </select>
        </div>
      </div>

      <div className="section-title">Sincronização</div>
      <div className="card">
        {!status ? (
          <p className="small text-2" style={{ margin: 0 }}>
            Modo local: o progresso fica salvo neste aparelho. Publique o app na sua VPS para sincronizar entre celular e computador.
          </p>
        ) : status.authRequired && !status.authed ? (
          <div className="row row-wrap">
            <input type="password" placeholder="senha do servidor" value={password} onChange={(e) => setPassword(e.target.value)} style={{ flex: 1, minWidth: 180 }} />
            <button
              className="btn"
              onClick={() =>
                login(password)
                  .then(() => showToast('Conectado!'))
                  .catch((e) => showToast(e.message))
              }
            >
              Entrar
            </button>
          </div>
        ) : (
          <div className="row row-wrap">
            <span className="small text-2" style={{ flex: 1 }}>
              Conectado ao servidor (v{status.version}).{' '}
              {lastSyncAt() ? `Última sincronização: ${new Date(lastSyncAt()).toLocaleTimeString('pt-BR')}` : ''}
            </span>
            <button className="btn btn-small" onClick={() => syncNow().then((ok) => showToast(ok ? 'Sincronizado' : 'Falha ao sincronizar'))}>
              Sincronizar agora
            </button>
            {status.authRequired && (
              <button
                className="btn btn-small btn-ghost"
                onClick={() => {
                  setToken('');
                  void refreshStatus();
                }}
              >
                Sair
              </button>
            )}
          </div>
        )}
        <div className="row row-wrap mt">
          <button className="btn btn-small" onClick={exportProgress}>
            Exportar progresso
          </button>
          <label className="btn btn-small" style={{ cursor: 'pointer' }}>
            Importar progresso
            <input type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => e.target.files?.[0] && importProgress(e.target.files[0])} />
          </label>
        </div>
      </div>

      <div className="section-title">Sobre</div>
      <div className="card small text-2">
        <p>
          <b>Academia de Xadrez</b> — projeto pessoal, sem vínculo com o Chess.com (apenas inspirado no funcionamento do tabuleiro dele).
        </p>
        <p style={{ marginBottom: 0 }}>
          Créditos: peças <i>mpchess</i> de Maxime Chupin (GPLv3+, recoloridas); base de aberturas e de puzzles do Lichess (domínio público,
          CC0); motor Stockfish 19 via stockfish.js (GPLv3); chess.js (BSD). Código do app: GPLv3.
        </p>
      </div>
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="switch">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

function WDL({ w, d, l }: { w: number; d: number; l: number }) {
  const t = Math.max(1, w + d + l);
  return (
    <div className="wdl">
      <div className="w" style={{ width: `${(w / t) * 100}%` }} />
      <div className="d" style={{ width: `${(d / t) * 100}%` }} />
      <div className="l" style={{ width: `${(l / t) * 100}%` }} />
    </div>
  );
}

function ChessComStats({ stats }: { stats: Stats }) {
  const { results, losses } = stats;
  const totalLosses = Math.max(1, results.loss);
  const pct = (n: number) => Math.round((n / totalLosses) * 100);
  const worst = (list: OpeningStat[]) =>
    [...list]
      .filter((o) => o.games >= 15)
      .sort((a, b) => (a.win + a.draw / 2) / a.games - (b.win + b.draw / 2) / b.games)
      .slice(0, 3);
  const rating = stats.rating;
  return (
    <div className="mt">
      <div className="grid grid-3">
        <div className="stat" style={{ background: '#2e2c29' }}>
          <div className="stat-v">{stats.total.toLocaleString('pt-BR')}</div>
          <div className="stat-l">partidas ({Object.entries(stats.byClass).map(([k, v]) => `${k}: ${v}`).join(' · ')})</div>
        </div>
        <div className="stat" style={{ background: '#2e2c29' }}>
          <div className="stat-v">{Math.round(((results.win + results.draw / 2) / Math.max(1, stats.total)) * 100)}%</div>
          <div className="stat-l">
            pontuação · {results.win}V {results.draw}E {results.loss}D
          </div>
        </div>
        <div className="stat" style={{ background: '#2e2c29' }}>
          <div className="stat-v">{pct(losses.timeout ?? 0)}%</div>
          <div className="stat-l">das derrotas foram por tempo</div>
        </div>
      </div>
      <div className="card mt" style={{ background: '#2e2c29' }}>
        <b>Como você perde</b>
        <div className="small text-2 mt">
          Xeque-mate: {pct(losses.checkmated ?? 0)}% · Abandono: {pct(losses.resigned ?? 0)}% · Tempo: {pct(losses.timeout ?? 0)}% · Abandono
          de partida: {pct(losses.abandoned ?? 0)}%
        </div>
        <p className="small muted" style={{ marginBottom: 0 }}>
          {pct(losses.timeout ?? 0) > 25
            ? 'Muitas derrotas por tempo: jogue mais rápido na abertura (use as linhas treinadas) e pratique partidas de 10 minutos.'
            : 'A maioria das derrotas vem do tabuleiro: o checklist Xeques–Capturas–Ameaças e os puzzles diários são o caminho mais curto.'}
        </p>
      </div>
      {rating.length > 3 && <RatingChart data={rating} label={stats.timeClass} />}
      <OpeningTable title="Suas aberturas de brancas" list={stats.openingsWhite} color="w" />
      <OpeningTable title="Suas aberturas de pretas" list={stats.openingsBlack} color="b" />
      {(worst(stats.openingsWhite).length > 0 || worst(stats.openingsBlack).length > 0) && (
        <div className="card mt" style={{ background: 'rgba(129,182,76,.12)' }}>
          <b>Sugestão de estudo (onde você mais perde pontos)</b>
          {[...worst(stats.openingsWhite).map((o) => ({ o, c: 'w' as const })), ...worst(stats.openingsBlack).map((o) => ({ o, c: 'b' as const }))].map(
            ({ o, c }, i) => {
              const lid = lessonFor(o.name, c);
              return (
                <div key={i} className="small mt" style={{ marginTop: 6 }}>
                  {c === 'w' ? 'Brancas' : 'Pretas'}: <b>{o.name}</b> ({Math.round(((o.win + o.draw / 2) / o.games) * 100)}% em {o.games}) →{' '}
                  <a href={`#/licao/${lid}`} style={{ textDecoration: 'underline' }}>
                    {lessonById.get(lid)?.title}
                  </a>
                </div>
              );
            },
          )}
        </div>
      )}
    </div>
  );
}

function OpeningTable({ title, list, color }: { title: string; list: OpeningStat[]; color: 'w' | 'b' }) {
  if (!list.length) return null;
  return (
    <div className="mt">
      <div className="bold small mb" style={{ marginBottom: 6 }}>
        {title}
      </div>
      <table className="tbl">
        <thead>
          <tr>
            <th>Abertura</th>
            <th className="num">Jogos</th>
            <th className="num">%</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {list.slice(0, 10).map((o, i) => (
            <tr key={i}>
              <td>
                <a href={`#/licao/${lessonFor(o.name, color)}`} style={{ textDecoration: 'none' }}>
                  {o.name}
                </a>
              </td>
              <td className="num">{o.games}</td>
              <td className="num">{Math.round(((o.win + o.draw / 2) / o.games) * 100)}%</td>
              <td style={{ width: 100 }}>
                <WDL w={o.win} d={o.draw} l={o.loss} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RatingChart({ data, label }: { data: { t: number; r: number }[]; label: string }) {
  const w = 600;
  const h = 140;
  const rs = data.map((d) => d.r);
  const min = Math.min(...rs) - 20;
  const max = Math.max(...rs) + 20;
  const t0 = data[0].t;
  const t1 = data[data.length - 1].t || t0 + 1;
  const pts = data.map((d) => `${((d.t - t0) / Math.max(1, t1 - t0)) * w},${h - ((d.r - min) / Math.max(1, max - min)) * h}`).join(' ');
  return (
    <div className="card mt" style={{ background: '#2e2c29' }}>
      <div className="row">
        <b>Rating {label}</b>
        <span className="spacer" />
        <span className="small text-2">
          {rs[0]} → <b>{rs[rs.length - 1]}</b> (máx. {Math.max(...rs)})
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 140, marginTop: 8 }} preserveAspectRatio="none">
        <polyline points={pts} fill="none" stroke="#81b64c" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
