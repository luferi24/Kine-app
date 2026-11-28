import { useEffect, useState } from 'react';
import { get as idbGet, set as idbSet, del as idbDel, keys as idbKeys, createStore } from 'idb-keyval';
import { readLS, writeLS } from './storage';
import { DEFAULT_API_URL } from '../config';
import type { RemoteItem, Section, AreaId } from './types';

export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;
const fileStore = createStore('gokine-files', 'files');

export function getApiUrl(): string {
  return (readLS<string>('apiUrl', '') || DEFAULT_API_URL || '').trim();
}

export function getDeviceToken(): string {
  let t = readLS<string>('deviceToken', '');
  if (!t) {
    const a = new Uint8Array(16);
    crypto.getRandomValues(a);
    t = Array.from(a, (b) => b.toString(16).padStart(2, '0')).join('');
    writeLS('deviceToken', t);
  }
  return t;
}

/** IDs de lo que subió este dispositivo (para permitir eliminarlo). */
export function myUploads(): string[] {
  return readLS<string[]>('myUploads', []);
}

async function getJSON(url: string) {
  const r = await fetch(url, { method: 'GET', redirect: 'follow' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}

async function postJSON(body: unknown) {
  const url = getApiUrl();
  if (!url) throw new Error('not_configured');
  const r = await fetch(url, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body)
  });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || 'error');
  return j;
}

// ---------- índice compartido (estado global sencillo) ----------
type IndexState = { items: RemoteItem[]; loading: boolean; error: string | null; updatedAt: string | null };
let state: IndexState = {
  items: readLS<RemoteItem[]>('remoteIndex', []),
  loading: false,
  error: null,
  updatedAt: readLS<string | null>('remoteIndexAt', null)
};
const subs = new Set<(s: IndexState) => void>();
function setState(p: Partial<IndexState>) {
  state = { ...state, ...p };
  subs.forEach((f) => f(state));
}

export async function refreshIndex() {
  const url = getApiUrl();
  if (!url) return;
  setState({ loading: true, error: null });
  try {
    const j = await getJSON(url + (url.includes('?') ? '&' : '?') + 'action=list');
    if (!j.ok) throw new Error(j.error || 'error');
    const now = new Date().toISOString();
    writeLS('remoteIndex', j.items);
    writeLS('remoteIndexAt', now);
    setState({ items: j.items, loading: false, updatedAt: now });
  } catch (e) {
    setState({ loading: false, error: navigator.onLine ? String((e as Error).message) : 'offline' });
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
    }
    return () => void subs.delete(setS);
  }, []);
  return { ...s, configured: !!getApiUrl(), refresh: refreshIndex };
}

export function filterRemote(items: RemoteItem[], section: Section, area: AreaId | 'all') {
  return items.filter((i) => i.section === section && (area === 'all' || i.area === area));
}

// ---------- archivos ----------
function b64ToBlob(b64: string, mime: string) {
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

function fileToB64(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(String(fr.result).split(',')[1] ?? '');
    fr.onerror = () => rej(fr.error);
    fr.readAsDataURL(file);
  });
}

export async function getCachedFile(fileId: string): Promise<Blob | undefined> {
  try {
    return await idbGet<Blob>(fileId, fileStore);
  } catch {
    return undefined;
  }
}

/** Obtiene el archivo (desde caché local o desde el servidor) y lo deja guardado para uso sin internet. */
export async function fetchFile(item: RemoteItem): Promise<Blob> {
  if (!item.fileId) throw new Error('no_file');
  const cached = await getCachedFile(item.fileId);
  if (cached) return cached;
  const url = getApiUrl();
  if (!url) throw new Error('not_configured');
  const j = await getJSON(url + (url.includes('?') ? '&' : '?') + 'action=file&id=' + encodeURIComponent(item.fileId));
  if (!j.ok) throw new Error(j.error || 'error');
  const blob = b64ToBlob(j.data, item.mime || j.mime || 'application/octet-stream');
  try {
    await idbSet(item.fileId, blob, fileStore);
  } catch {
    /* sin espacio: se usa igual sin guardar */
  }
  return blob;
}

export async function offlineStats() {
  try {
    const ks = await idbKeys(fileStore);
    let bytes = 0;
    for (const k of ks) {
      const b = await idbGet<Blob>(k, fileStore);
      bytes += b?.size ?? 0;
    }
    return { count: ks.length, bytes };
  } catch {
    return { count: 0, bytes: 0 };
  }
}

export async function clearOffline() {
  const ks = await idbKeys(fileStore);
  await Promise.all(ks.map((k) => idbDel(k, fileStore)));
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
  const payload: Record<string, unknown> = {
    action: 'upload',
    code: readLS<string>('uploadCode', ''),
    ownerToken: getDeviceToken(),
    meta: { ...meta, author: readLS<string>('authorName', '') }
  };
  if (file) {
    payload.file = { name: file.name, mime: file.type || guessMime(file.name), data: await fileToB64(file) };
  }
  const j = await postJSON(payload);
  const item = j.item as RemoteItem;
  writeLS('myUploads', [item.id, ...myUploads()]);
  if (file && item.fileId) {
    try {
      await idbSet(item.fileId, file, fileStore);
    } catch { /* */ }
  }
  setState({ items: [item, ...state.items] });
  writeLS('remoteIndex', state.items);
  return item;
}

export async function deleteItem(item: RemoteItem, adminCode?: string) {
  await postJSON({ action: 'delete', id: item.id, ownerToken: getDeviceToken(), code: adminCode || undefined });
  if (item.fileId) await idbDel(item.fileId, fileStore).catch(() => undefined);
  setState({ items: state.items.filter((i) => i.id !== item.id) });
  writeLS('remoteIndex', state.items);
}

export async function checkCode(code: string): Promise<'admin' | 'uploader' | null> {
  try {
    const j = await postJSON({ action: 'check', code });
    return j.role;
  } catch {
    return null;
  }
}

export async function ping(url: string): Promise<boolean> {
  try {
    const j = await getJSON(url.trim());
    return j.ok && j.app === 'GoKine';
  } catch {
    return false;
  }
}

export function guessMime(name: string): string {
  const ext = name.toLowerCase().split('.').pop() || '';
  const map: Record<string, string> = {
    glb: 'model/gltf-binary', gltf: 'model/gltf+json', mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4',
    ogg: 'audio/ogg', pdf: 'application/pdf', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime',
    gif: 'image/gif', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp',
    doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', txt: 'text/plain'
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
  return (n / 1024 / 1024).toFixed(1) + ' MB';
}

export function driveLink(fileId: string) {
  return `https://drive.google.com/file/d/${fileId}/view`;
}
