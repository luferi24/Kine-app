import { useEffect, useState, useCallback } from 'react';

const PREFIX = 'gokine.';
const listeners = new Map<string, Set<(v: unknown) => void>>();

export function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function writeLS<T>(key: string, value: T) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* almacenamiento lleno o bloqueado */
  }
  listeners.get(key)?.forEach((fn) => fn(value));
}

/** Estado persistente en localStorage, sincronizado entre componentes. */
export function usePersistent<T>(key: string, fallback: T): [T, (v: T | ((p: T) => T)) => void] {
  const [val, setVal] = useState<T>(() => readLS(key, fallback));
  useEffect(() => {
    const fn = (v: unknown) => setVal(v as T);
    if (!listeners.has(key)) listeners.set(key, new Set());
    listeners.get(key)!.add(fn);
    return () => void listeners.get(key)!.delete(fn);
  }, [key]);
  const set = useCallback(
    (v: T | ((p: T) => T)) => {
      const next = typeof v === 'function' ? (v as (p: T) => T)(readLS(key, fallback)) : v;
      writeLS(key, next);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key]
  );
  return [val, set];
}

export const BACKUP_KEYS = [
  'lang', 'favorites', 'notes', 'customCards', 'customQuiz', 'cardProgress', 'quizStats',
  'soundStats', 'pauta', 'pautas', 'apiUrl', 'authorName', 'uploadCode', 'deviceToken', 'area'
];

export function exportBackup(): string {
  const data: Record<string, unknown> = { app: 'GoKine', version: 1, date: new Date().toISOString() };
  for (const k of BACKUP_KEYS) {
    const raw = localStorage.getItem(PREFIX + k);
    if (raw != null) data[k] = JSON.parse(raw);
  }
  try {
    data.theme = localStorage.getItem(PREFIX + 'theme');
  } catch { /* */ }
  return JSON.stringify(data, null, 2);
}

export function importBackup(json: string): number {
  const data = JSON.parse(json);
  if (data.app !== 'GoKine') throw new Error('invalid');
  let n = 0;
  for (const k of BACKUP_KEYS) {
    if (k in data) {
      writeLS(k, data[k]);
      n++;
    }
  }
  if (typeof data.theme === 'string') localStorage.setItem(PREFIX + 'theme', data.theme);
  return n;
}

export function downloadText(name: string, text: string, mime = 'application/json') {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
