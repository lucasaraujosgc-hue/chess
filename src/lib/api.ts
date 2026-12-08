// Cliente da API do servidor (VPS). O app funciona sem servidor (modo offline/local);
// com servidor, sincroniza o progresso, importa partidas do Chess.com e serve puzzles do Lichess.
import { getProgress, replaceProgress, setOnChange } from './store';
import { mergeProgress, type Progress } from './progress-model';

const TOKEN_KEY = 'academia.token';

export interface ServerStatus {
  ok: boolean;
  version: string;
  authRequired: boolean;
  authed: boolean;
  puzzles: number;
  chesscom: { username: string | null; games: number; importing: boolean; lastImport: number | null; message?: string };
  mistakes: { count: number; running: boolean; message?: string };
}

let status: ServerStatus | null = null;
let statusPromise: Promise<ServerStatus | null> | null = null;
const listeners = new Set<() => void>();

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) ?? '';
  } catch {
    return '';
  }
}
export function setToken(t: string) {
  try {
    if (t) localStorage.setItem(TOKEN_KEY, t);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {}
}

export async function api<T = unknown>(path: string, init: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', ...(init.headers as Record<string, string>) };
  const t = getToken();
  if (t) headers.Authorization = `Bearer ${t}`;
  const res = await fetch(`./api${path}`, { ...init, headers });
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const j = await res.json();
      msg = j.error ?? msg;
    } catch {}
    throw new Error(msg);
  }
  return (await res.json()) as T;
}

export function onStatus(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
export function currentStatus() {
  return status;
}

export async function refreshStatus(): Promise<ServerStatus | null> {
  statusPromise = (async () => {
    try {
      const s = await api<ServerStatus>('/status');
      status = s;
    } catch {
      status = null;
    }
    listeners.forEach((l) => l());
    return status;
  })();
  return statusPromise;
}

export async function login(password: string) {
  const r = await api<{ token: string }>('/login', { method: 'POST', body: JSON.stringify({ password }) });
  setToken(r.token);
  await refreshStatus();
  await syncNow();
}

let lastSync = 0;
let syncing = false;
let timer: number | null = null;
export const lastSyncAt = () => lastSync;

/** Envia o progresso local e recebe a versão mesclada do servidor. */
export async function syncNow(): Promise<boolean> {
  const s = status ?? (await refreshStatus());
  if (!s || (s.authRequired && !s.authed) || syncing) return false;
  syncing = true;
  try {
    const remote = await api<Progress>('/progress', { method: 'PUT', body: JSON.stringify(getProgress()) });
    const merged = mergeProgress(getProgress(), remote);
    replaceProgress(merged);
    lastSync = Date.now();
    listeners.forEach((l) => l());
    return true;
  } catch {
    return false;
  } finally {
    syncing = false;
  }
}

/** Liga a sincronização automática (após mudanças e periodicamente). */
export function startSync() {
  setOnChange(() => {
    if (timer) clearTimeout(timer);
    timer = window.setTimeout(() => void syncNow(), 4000);
  });
  void refreshStatus().then(() => syncNow());
  window.addEventListener('online', () => void syncNow());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void syncNow();
  });
}
