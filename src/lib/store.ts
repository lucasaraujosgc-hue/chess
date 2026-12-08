import { useSyncExternalStore } from 'react';
import { emptyProgress, normalize, type Progress, type DayActivity } from './progress-model';
import { setSoundEnabled, setSoundVolume } from '../board/sounds';

const KEY = 'academia.progress.v1';

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return normalize(JSON.parse(raw));
  } catch {}
  return emptyProgress();
}

let state: Progress = load();
const listeners = new Set<() => void>();
let onChange: (() => void) | null = null;

applySettingsSideEffects();

function applySettingsSideEffects() {
  setSoundEnabled(state.settings.sound);
  setSoundVolume(state.settings.volume);
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
}

export function getProgress() {
  return state;
}

/** Substitui o estado inteiro (usado pela sincronização). */
export function replaceProgress(p: Progress, notifySync = false) {
  state = normalize(p);
  save();
  applySettingsSideEffects();
  listeners.forEach((l) => l());
  if (notifySync) onChange?.();
}

export function updateProgress(fn: (draft: Progress) => void) {
  const next = structuredClone(state);
  fn(next);
  next.updatedAt = Date.now();
  state = next;
  save();
  applySettingsSideEffects();
  listeners.forEach((l) => l());
  onChange?.();
}

export function setOnChange(cb: () => void) {
  onChange = cb;
}

export function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useProgress<T>(selector: (p: Progress) => T): T {
  return useSyncExternalStore(subscribe, () => selector(state), () => selector(state));
}

export const useSettings = () => useProgress((p) => p.settings);

export function today(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Registra atividade do dia (XP, lições, puzzles, treinos). */
export function addActivity(kind: 'lessons' | 'puzzles' | 'drills' | null, xp: number) {
  updateProgress((p) => {
    const k = today();
    const d: DayActivity = p.days[k] ?? { xp: 0, lessons: 0, puzzles: 0, drills: 0, at: 0 };
    d.xp += xp;
    if (kind) d[kind] += 1;
    d.at = Date.now();
    p.days[k] = d;
  });
}

/** Dias seguidos estudando (contando hoje ou ontem como ponta). */
export function streakDays(p: Progress): number {
  let n = 0;
  const d = new Date();
  if (!p.days[today(d)]) d.setDate(d.getDate() - 1);
  while (p.days[today(d)]) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
