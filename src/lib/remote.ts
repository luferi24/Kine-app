/**
 * Biblioteca PERSONAL: los archivos que sube cada persona se guardan solo en su dispositivo (IndexedDB).
 * (El nombre del módulo se mantiene por compatibilidad con el resto del código.)
 */
import { useEffect, useState } from 'react';
import { get as idbGet, set as idbSet, del as idbDel, keys as idbKeys, entries as idbEntries, createStore } from 'idb-keyval';
import type { RemoteItem, Section, AreaId } from './types';

export const MAX_UPLOAD_BYTES = 200 * 1024 * 1024;
const fileStore = createStore('gokine-files', 'files');
const itemStore = createStore('gokine-items', 'items');

// ---------- estado global sencillo ----------
type LibState = { items: RemoteItem[]; loading: boolean; error: string | null; updatedAt: string | null };
let state: LibState = { items: [], loading: true, error: null, updatedAt: null };
const subs = new Set<(s: LibState) => void>();
function setState(p: Partial<LibState>) {
  state = { ...state, ...p };
  subs.forEach((f) => f(state));
}
const sortItems = (a: RemoteItem[]) => [...a].sort((x, y) => y.createdAt.localeCompare(x.createdAt));

export async function refreshIndex() {
  try {
    const all = await idbEntries<string, RemoteItem>(itemStore);
    setState({ items: sortItems(all.map(([, v]) => v)), loading: false, error: null, updatedAt: new Date().toISOString() });
  } catch (e) {
    setState({ loading: false, error: String((e as Error).message || e) });
  }
}

let started = false;
export function useRemoteIndex() {
  const [s, setS] = useState(state);
  useEffect(() => {
    subs.add(setS);
    if (!started) {
      started = true;
      refreshIndex();
      // Pedir almacenamiento persistente para que el navegador no borre los archivos.
      navigator.storage?.persist?.().catch(() => undefined);
    }
    return () => void subs.delete(setS);
  }, []);
  return { ...s, configured: true, refresh: refreshIndex };
}

export function getItem(id: string) {
  return state.items.find((i) => i.id === id);
}

export function filterRemote(items: RemoteItem[], section: Section, area: AreaId | 'all') {
  return items.filter((i) => i.section === section && (area === 'all' || i.area === area));
}

// ---------- archivos ----------
export async function getCachedFile(fileId: string): Promise<Blob | undefined> {
  try {
    return await idbGet<Blob>(fileId, fileStore);
  } catch {
    return undefined;
  }
}

export async function fetchFile(item: RemoteItem): Promise<Blob> {
  if (!item.fileId) throw new Error('no_file');
  const b = await getCachedFile(item.fileId);
  if (!b) throw new Error('missing_file');
  return b;
}

export async function offlineStats() {
  try {
    const est = await navigator.storage?.estimate?.();
    const ks = await idbKeys(fileStore);
    let bytes = 0;
    for (const k of ks) bytes += (await idbGet<Blob>(k, fileStore))?.size ?? 0;
    return { count: ks.length, bytes, quota: est?.quota ?? 0 };
  } catch {
    return { count: 0, bytes: 0, quota: 0 };
  }
}

export interface UploadMeta {
  section: Section;
  area: AreaId;
  title: string;
  description?: string;
  source?: string;
  link?: string;
  extra?: Record<string, unknown>;
}

export async function uploadItem(meta: UploadMeta, file?: File | null) {
  if (file && file.size > MAX_UPLOAD_BYTES) throw new Error('too_big');
  const id = crypto.randomUUID();
  const item: RemoteItem = {
    id,
    section: meta.section,
    area: meta.area,
    title: meta.title.slice(0, 200),
    description: meta.description,
    source: meta.source,
    link: /^https?:\/\//.test(meta.link || '') ? meta.link : '',
    extra: meta.extra ?? {},
    createdAt: new Date().toISOString()
  };
  if (file) {
    item.fileId = 'f-' + id;
    item.fileName = file.name;
    item.mime = file.type || guessMime(file.name);
    item.size = file.size;
    await idbSet(item.fileId, new Blob([file], { type: item.mime }), fileStore);
  }
  await idbSet(id, item, itemStore);
  setState({ items: sortItems([item, ...state.items]) });
  return item;
}

export async function updateItem(id: string, patch: Partial<RemoteItem>) {
  const cur = (await idbGet<RemoteItem>(id, itemStore)) ?? getItem(id);
  if (!cur) return;
  const next = { ...cur, ...patch };
  await idbSet(id, next, itemStore);
  setState({ items: state.items.map((i) => (i.id === id ? next : i)) });
  return next;
}

export async function deleteItem(item: RemoteItem) {
  if (item.fileId) await idbDel(item.fileId, fileStore).catch(() => undefined);
  await idbDel(item.id, itemStore);
  setState({ items: state.items.filter((i) => i.id !== item.id) });
}

/** Para respaldo completo */
export async function allItemsWithFiles() {
  const items = (await idbEntries<string, RemoteItem>(itemStore)).map(([, v]) => v);
  const files: Record<string, Blob> = {};
  for (const it of items) {
    if (it.fileId) {
      const b = await getCachedFile(it.fileId);
      if (b) files[it.fileId] = b;
    }
  }
  return { items, files };
}

export async function restoreItems(items: RemoteItem[], files: Record<string, Blob>) {
  for (const [k, b] of Object.entries(files)) await idbSet(k, b, fileStore);
  for (const it of items) await idbSet(it.id, it, itemStore);
  await refreshIndex();
}

export function guessMime(name: string): string {
  const ext = name.toLowerCase().split('.').pop() || '';
  const map: Record<string, string> = {
    glb: 'model/gltf-binary', gltf: 'model/gltf+json', mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4',
    ogg: 'audio/ogg', pdf: 'application/pdf', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime',
    gif: 'image/gif', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', heic: 'image/heic',
    doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    txt: 'text/plain', md: 'text/markdown', csv: 'text/csv'
  };
  return map[ext] || 'application/octet-stream';
}

export type FileKind = 'pdf' | 'image' | 'audio' | 'video' | 'model' | 'text' | 'other';
export function fileKind(mime = '', name = ''): FileKind {
  const ext = name.toLowerCase().split('.').pop() || '';
  if (mime === 'application/pdf' || ext === 'pdf') return 'pdf';
  if (mime.startsWith('image/')) return 'image';
  if (mime.startsWith('audio/') || ['mp3', 'wav', 'm4a', 'ogg'].includes(ext)) return 'audio';
  if (mime.startsWith('video/') || ['mp4', 'webm', 'mov'].includes(ext)) return 'video';
  if (mime.startsWith('model/') || ['glb', 'gltf'].includes(ext)) return 'model';
  if (mime.startsWith('text/')) return 'text';
  return 'other';
}

export function formatBytes(n?: number) {
  if (!n) return '';
  if (n < 1024) return n + ' B';
  if (n < 1024 * 1024) return (n / 1024).toFixed(0) + ' KB';
  if (n < 1024 ** 3) return (n / 1024 / 1024).toFixed(1) + ' MB';
  return (n / 1024 ** 3).toFixed(1) + ' GB';
}
