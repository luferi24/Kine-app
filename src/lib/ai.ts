/**
 * Generación de material de estudio con Gemini (Google AI Studio, nivel gratuito).
 * La llamada se hace directo desde el navegador con la clave que la persona guarda en Ajustes.
 */
import { unzipSync, strFromU8 } from 'fflate';
import { readLS } from './storage';
import { fetchFile, updateItem, getItem } from './remote';
import { areaById } from '../content/areas';
import type { AiStudy, RemoteItem } from './types';

export const DEFAULT_MODEL = 'gemini-flash-latest';
const API = 'https://generativelanguage.googleapis.com';
const INLINE_MAX = 14 * 1024 * 1024; // ~20 MB por petición tras codificar en base64

/** Quita espacios, saltos de línea y caracteres invisibles que se cuelan al copiar. */
export const cleanKey = (k: string) => k.replace(/[^\x21-\x7E]/g, '');
export const getGeminiKey = () => cleanKey(readLS<string>('geminiKey', ''));
const withKey = (url: string, key: string) => url + (url.includes('?') ? '&' : '?') + 'key=' + encodeURIComponent(key);

function netError(e: unknown) {
  const m = String((e as Error)?.message || e);
  return /load failed|failed to fetch|networkerror|network/i.test(m) ? 'network' : m;
}
export const getGeminiModel = () => readLS<string>('geminiModel', '').trim() || DEFAULT_MODEL;

const INLINE_MIME = /^(application\/pdf|image\/(png|jpeg|webp|heic|heif)|audio\/|video\/|text\/)/;

/** ¿Se puede generar material a partir de este archivo? */
export function canGenerate(item: RemoteItem): boolean {
  const name = (item.fileName || '').toLowerCase();
  if (/\.(docx|pptx|xlsx)$/.test(name)) return true;
  return !!item.mime && INLINE_MIME.test(item.mime) && !item.mime.startsWith('video/');
}

// ---------- extracción de texto de Office (docx/pptx/xlsx) ----------
function xmlText(xml: string) {
  return xml
    .replace(/<\/(w:p|a:p)>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function officeText(blob: Blob, name: string): Promise<string> {
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()));
  const n = name.toLowerCase();
  if (n.endsWith('.docx')) return xmlText(strFromU8(files['word/document.xml'] ?? new Uint8Array()));
  if (n.endsWith('.pptx')) {
    const slides = Object.keys(files)
      .filter((k) => /^ppt\/slides\/slide\d+\.xml$/.test(k))
      .sort((a, b) => Number(a.match(/\d+/)![0]) - Number(b.match(/\d+/)![0]));
    return slides.map((k, i) => `--- Diapositiva ${i + 1} ---\n` + xmlText(strFromU8(files[k]))).join('\n\n');
  }
  if (n.endsWith('.xlsx')) return xmlText(strFromU8(files['xl/sharedStrings.xml'] ?? new Uint8Array()));
  return '';
}

function blobToB64(blob: Blob): Promise<string> {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(String(fr.result).split(',')[1] ?? '');
    fr.onerror = () => rej(fr.error);
    fr.readAsDataURL(blob);
  });
}

async function apiError(r: Response) {
  let msg = `HTTP ${r.status}`;
  try {
    const j = await r.json();
    msg = j.error?.message || msg;
  } catch { /* */ }
  if ((r.status === 400 || r.status === 401 || r.status === 403) && /API key|permission|unauth/i.test(msg)) return 'invalid_key';
  if (r.status === 429) return 'quota';
  if (r.status === 404) return 'model_not_found';
  if (r.status === 503 || r.status === 500 || /overloaded|high demand|unavailable/i.test(msg)) return 'overloaded';
  return msg;
}

/** Errores en los que conviene probar otro modelo. */
const RETRYABLE = new Set(['overloaded', 'quota', 'model_not_found']);
const FALLBACKS = ['gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];

let listedModels: string[] | null = null;
/** Modelos "flash" disponibles para esta clave (se consulta una vez). */
async function availableFlashModels(key: string): Promise<string[]> {
  if (listedModels) return listedModels;
  try {
    const r = await fetch(withKey(`${API}/v1beta/models?pageSize=200`, key));
    const j = await r.json();
    listedModels = ((j.models ?? []) as { name: string; supportedGenerationMethods?: string[] }[])
      .filter((m) => /flash/.test(m.name) && !/image|tts|audio|live|embedding|thinking-exp/.test(m.name) && m.supportedGenerationMethods?.includes('generateContent'))
      .map((m) => m.name.replace(/^models\//, ''))
      .sort((a, b) => b.localeCompare(a));
  } catch {
    listedModels = [];
  }
  return listedModels;
}

/**
 * Llama a generateContent probando varios modelos si uno está saturado, sin cuota o no existe.
 * Devuelve la respuesta JSON y el modelo que funcionó.
 */
async function generateWithFallback(key: string, preferred: string, body: unknown, onModel?: (m: string) => void) {
  const tried = new Set<string>();
  let lastErr = 'overloaded';
  const tryModel = async (model: string) => {
    tried.add(model);
    onModel?.(model);
    for (let attempt = 0; attempt < 2; attempt++) {
      const r = await fetch(withKey(`${API}/v1beta/models/${encodeURIComponent(model)}:generateContent`, key), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (r.ok) return { json: await r.json(), model };
      lastErr = await apiError(r);
      if (lastErr !== 'overloaded') break;
      await new Promise((res) => setTimeout(res, 2500));
    }
    if (!RETRYABLE.has(lastErr)) throw new Error(lastErr);
    return null;
  };
  for (const m of [preferred, ...FALLBACKS]) {
    if (!m || tried.has(m)) continue;
    const res = await tryModel(m);
    if (res) return res;
  }
  for (const m of await availableFlashModels(key)) {
    if (tried.has(m)) continue;
    const res = await tryModel(m);
    if (res) return res;
  }
  throw new Error(lastErr);
}

/** Sube un archivo grande a la API de archivos de Gemini y espera a que esté listo. */
async function uploadToGemini(blob: Blob, mime: string, name: string, key: string) {
  const boundary = 'gokine' + Math.random().toString(36).slice(2);
  const body = new Blob([
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n`,
    JSON.stringify({ file: { display_name: name.slice(0, 100) } }),
    `\r\n--${boundary}\r\nContent-Type: ${mime}\r\n\r\n`,
    blob,
    `\r\n--${boundary}--\r\n`
  ]);
  const r = await fetch(withKey(`${API}/upload/v1beta/files?uploadType=multipart`, key), {
    method: 'POST',
    headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
    body
  });
  if (!r.ok) throw new Error(await apiError(r));
  let file = (await r.json()).file;
  for (let i = 0; i < 60 && file?.state === 'PROCESSING'; i++) {
    await new Promise((res) => setTimeout(res, 2000));
    const g = await fetch(withKey(`${API}/v1beta/${file.name}`, key));
    if (!g.ok) throw new Error(await apiError(g));
    file = await g.json();
  }
  if (file?.state === 'FAILED') throw new Error('file_failed');
  return { file_data: { mime_type: mime, file_uri: file.uri } };
}

const L = { type: 'OBJECT', properties: { es: { type: 'STRING' }, en: { type: 'STRING' } }, required: ['es', 'en'] };
const LL = {
  type: 'OBJECT',
  properties: { es: { type: 'ARRAY', items: { type: 'STRING' } }, en: { type: 'ARRAY', items: { type: 'STRING' } } },
  required: ['es', 'en']
};
const SCHEMA = {
  type: 'OBJECT',
  properties: {
    summary: L,
    keyPoints: { type: 'ARRAY', items: L },
    questions: {
      type: 'ARRAY',
      items: { type: 'OBJECT', properties: { q: L, options: LL, answer: { type: 'INTEGER' }, why: L }, required: ['q', 'options', 'answer', 'why'] }
    },
    cases: {
      type: 'ARRAY',
      items: { type: 'OBJECT', properties: { title: L, presentation: L, questions: LL, discussion: L }, required: ['title', 'presentation', 'questions', 'discussion'] }
    },
    drugs: {
      type: 'ARRAY',
      items: { type: 'OBJECT', properties: { name: { type: 'STRING' }, group: L, use: L, kine: L }, required: ['name', 'group', 'use', 'kine'] }
    }
  },
  required: ['summary', 'keyPoints', 'questions', 'cases', 'drugs']
};

function prompt(item: RemoteItem) {
  const area = areaById(item.area).name.es;
  return `Eres docente de kinesiología (fisioterapia) en Chile, experto/a en el área "${area}".
Analiza el material adjunto${item.title ? ` titulado "${item.title}"` : ''} y genera material de estudio para estudiantes y kinesiólogos.

Reglas:
- Básate en el contenido del material. Si agregas conocimiento general necesario, que sea consistente con la evidencia y guías actuales; no inventes datos, cifras ni citas.
- Usa terminología de kinesiología de Chile en español (p. ej., "kinesiólogo", "kinesioterapia") y terminología estándar de physiotherapy en inglés.
- Cada texto debe venir en español ("es") e inglés ("en") con el mismo contenido.

Genera:
1. summary: resumen claro y estructurado de 150–300 palabras (puedes usar viñetas que empiecen con "• ").
2. keyPoints: 6–12 puntos importantes, concretos y útiles para la práctica clínica o la evaluación.
3. questions: 6–10 preguntas de selección múltiple con 4 alternativas cada una; "answer" es el índice (0–3) de la correcta; "why" explica brevemente por qué. Varía la posición de la correcta.
4. cases: 2 casos clínicos ficticios y realistas aplicados al tema (presentación con edad, contexto, hallazgos de evaluación), con 2–4 preguntas de razonamiento clínico y una discusión con la respuesta esperada y el enfoque kinésico.
5. drugs: fármacos mencionados en el material o claramente relacionados con el tema que un kinesiólogo debe conocer (grupo, uso principal, y "kine": implicancias para la sesión, p. ej. momento de administración, efectos que afectan el ejercicio, precauciones). Si el tema no tiene fármacos relevantes, devuelve una lista vacía.`;
}

/** Genera (o regenera) el material de estudio de un archivo y lo guarda en el elemento. */
export async function generateStudy(itemId: string): Promise<void> {
  const item = getItem(itemId);
  if (!item) return;
  const key = getGeminiKey();
  const model = getGeminiModel();
  if (!key) {
    await updateItem(itemId, { ai: { status: 'error', error: 'no_key', updatedAt: new Date().toISOString() } });
    return;
  }
  await updateItem(itemId, { ai: { status: 'pending', model, updatedAt: new Date().toISOString() } });
  try {
    const blob = await fetchFile(item);
    const name = item.fileName || item.title;
    const parts: unknown[] = [];
    if (/\.(docx|pptx|xlsx)$/i.test(name)) {
      const txt = (await officeText(blob, name)).slice(0, 400_000);
      if (!txt.trim()) throw new Error('empty_text');
      parts.push({ text: `Contenido del archivo "${name}":\n\n${txt}` });
    } else if (blob.size <= INLINE_MAX) {
      parts.push({ inline_data: { mime_type: item.mime, data: await blobToB64(blob) } });
    } else {
      parts.push(await uploadToGemini(blob, item.mime || 'application/pdf', name, key));
    }
    if (item.description) parts.push({ text: `Descripción del usuario: ${item.description}` });
    parts.push({ text: prompt(item) });

    const { json: j, model: used } = await generateWithFallback(key, model, {
      contents: [{ role: 'user', parts }],
      generationConfig: { responseMimeType: 'application/json', responseSchema: SCHEMA, temperature: 0.4, maxOutputTokens: 32768 }
    });
    const text: string = (j.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? '').join('');
    if (!text) throw new Error(j.promptFeedback?.blockReason ? 'blocked' : 'empty_response');
    const data = sanitize(JSON.parse(text));
    await updateItem(itemId, { ai: { status: 'done', data, model: used, updatedAt: new Date().toISOString() } });
  } catch (e) {
    await updateItem(itemId, { ai: { status: 'error', error: netError(e), model, updatedAt: new Date().toISOString() } });
  }
}

/** Normaliza la respuesta para que la interfaz nunca falle con datos incompletos. */
function sanitize(d: Partial<AiStudy>): AiStudy {
  const l = (v: unknown) => {
    const o = (v ?? {}) as { es?: string; en?: string };
    return { es: String(o.es ?? o.en ?? ''), en: String(o.en ?? o.es ?? '') };
  };
  const ll = (v: unknown) => {
    const o = (v ?? {}) as { es?: string[]; en?: string[] };
    const es = Array.isArray(o.es) ? o.es.map(String) : [];
    const en = Array.isArray(o.en) ? o.en.map(String) : [];
    return { es: es.length ? es : en, en: en.length ? en : es };
  };
  const arr = <T,>(v: unknown) => (Array.isArray(v) ? (v as T[]) : []);
  return {
    summary: l(d.summary),
    keyPoints: arr(d.keyPoints).map(l),
    questions: arr<Record<string, unknown>>(d.questions)
      .map((q) => ({ q: l(q.q), options: ll(q.options), answer: Number(q.answer) || 0, why: l(q.why) }))
      .filter((q) => q.options.es.length >= 2 && q.answer >= 0 && q.answer < q.options.es.length),
    cases: arr<Record<string, unknown>>(d.cases).map((c) => ({ title: l(c.title), presentation: l(c.presentation), questions: ll(c.questions), discussion: l(c.discussion) })),
    drugs: arr<Record<string, unknown>>(d.drugs).map((x) => ({ name: String(x.name ?? ''), group: l(x.group), use: l(x.use), kine: l(x.kine) }))
  };
}

/** Prueba la clave con una petición mínima. */
export async function testGemini(rawKey: string, model: string): Promise<'ok' | string> {
  if (rawKey.includes('…') || rawKey.includes('...')) return 'truncated_key';
  const key = cleanKey(rawKey);
  if (key.length < 20) return 'truncated_key';
  try {
    await generateWithFallback(key, model || DEFAULT_MODEL, { contents: [{ parts: [{ text: 'Responde solo: OK' }] }], generationConfig: { maxOutputTokens: 20 } });
    return 'ok';
  } catch (e) {
    return netError(e);
  }
}
