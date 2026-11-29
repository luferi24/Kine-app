import { TOPICS } from '../content/topics';
import { EXERCISES } from '../content/exercises';
import { SOUNDS } from '../content/sounds';
import { MODELS } from '../content/models';
import { FLASHCARDS } from '../content/study';
import type { Lang, RemoteItem, L } from './types';
import { remoteHref } from '../components/RemoteList';

export interface Hit { key: string; title: string; sub: string; href: string; kind: string; score: number }

export const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const both = (v?: L) => (v ? `${v.es} ${v.en}` : '');

export function search(q: string, lang: Lang, remote: RemoteItem[]): Hit[] {
  const terms = norm(q).split(/\s+/).filter((x) => x.length > 1);
  if (!terms.length) return [];
  const hits: Hit[] = [];
  const add = (key: string, title: string, sub: string, href: string, kind: string, hay: string) => {
    const h = norm(hay);
    const tt = norm(title);
    let score = 0;
    for (const term of terms) {
      if (!h.includes(term)) return;
      score += tt.includes(term) ? 3 : 1;
    }
    hits.push({ key, title, sub, href, kind, score });
  };
  for (const x of TOPICS) {
    add('topic:' + x.id, x.title[lang], x.summary[lang], `/materia/${x.id}`, 'book',
      [both(x.title), both(x.summary), ...x.sections.map((s) => both(s.h) + ' ' + both(s.body)), ...(x.tags ?? [])].join(' '));
  }
  for (const x of EXERCISES) {
    add('ex:' + x.id, x.name[lang], x.objective[lang], `/ejercicios/${x.id}`, 'dumbbell',
      [both(x.name), both(x.objective), ...x.indications.es, ...x.indications.en, ...x.steps.es].join(' '));
  }
  for (const x of SOUNDS) {
    add('sound:' + x.id, x.name[lang], x.pitch[lang], `/ruidos/${x.id}`, 'wave',
      [both(x.name), both(x.description), both(x.clinical), both(x.mechanism)].join(' '));
  }
  for (const x of MODELS) {
    add('model:' + x.id, x.name[lang], x.description[lang], `/modelos/${x.id}`, 'cube',
      [both(x.name), both(x.description), ...x.parts.map((p) => both(p.name) + ' ' + both(p.desc))].join(' '));
  }
  for (const x of FLASHCARDS) {
    add('card:' + x.id, x.front[lang], x.back[lang], `/estudio`, 'cards', both(x.front) + ' ' + both(x.back));
  }
  for (const x of remote) {
    add('remote:' + x.id, x.title, x.source || x.fileName || '', remoteHref(x), 'file',
      [x.title, x.description, x.source, x.fileName, both(x.ai?.data?.summary), ...(x.ai?.data?.keyPoints ?? []).map(both)].join(' '));
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 60);
}

export function resolveKey(key: string, lang: Lang, remote: RemoteItem[]): Omit<Hit, 'score'> | null | undefined {
  const [type, ...rest] = key.split(':');
  const id = rest.join(':');
  if (type === 'topic') { const x = TOPICS.find((t) => t.id === id); return x && { key, title: x.title[lang], sub: x.summary[lang], href: `/materia/${id}`, kind: 'book' }; }
  if (type === 'ex') {
    const x = EXERCISES.find((t) => t.id === id);
    if (x) return { key, title: x.name[lang], sub: x.objective[lang], href: `/ejercicios/${id}`, kind: 'dumbbell' };
    const r = remote.find((i) => 'r:' + i.id === id);
    return r ? { key, title: r.title, sub: r.author ?? '', href: `/ejercicios/${id}`, kind: 'dumbbell' } : null;
  }
  if (type === 'sound') { const x = SOUNDS.find((t) => t.id === id); return x && { key, title: x.name[lang], sub: x.pitch[lang], href: `/ruidos/${id}`, kind: 'wave' }; }
  if (type === 'model') { const x = MODELS.find((t) => t.id === id); return x && { key, title: x.name[lang], sub: x.description[lang], href: `/modelos/${id}`, kind: 'cube' }; }
  if (type === 'remote') { const x = remote.find((t) => t.id === id); return x ? { key, title: x.title, sub: x.author ?? '', href: remoteHref(x), kind: 'cloud' } : null; }
  return null;
}
