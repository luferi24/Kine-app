import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../lib/app';
import { useRemoteIndex } from '../lib/remote';
import { resolveKey } from '../lib/search';
import { useNotes } from '../components/NoteBox';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/PageHead';
import { Sheet } from '../components/Sheet';

export function FavoritosPage() {
  const { t, lang, favorites, toggleFav } = useApp();
  const { items } = useRemoteIndex();
  const list = favorites.map((k) => resolveKey(k, lang, items)).filter(Boolean) as NonNullable<ReturnType<typeof resolveKey>>[];
  return (
    <div className="stack">
      <PageHead back title={t('favoritos')} />
      {list.length === 0 && <p className="empty">{t('noFavs')}</p>}
      {list.map((h) => (
        <div key={h.key} className="card list-item">
          <div className="ic"><Icon name={h.kind} /></div>
          <Link to={h.href} className="grow" style={{ color: 'inherit' }}><h3>{h.title}</h3><p>{h.sub}</p></Link>
          <button className="iconbtn on" onClick={() => toggleFav(h.key)} aria-label={t('delete')}><Icon name="star" fill /></button>
        </div>
      ))}
    </div>
  );
}

export function NotasPage() {
  const { t } = useApp();
  const [notes, setNotes] = useNotes();
  const [edit, setEdit] = useState<{ k: string; title: string; text: string } | null>(null);
  const list = Object.entries(notes).sort((a, b) => b[1].updatedAt.localeCompare(a[1].updatedAt));
  const save = () => {
    if (!edit) return;
    setNotes((n) => {
      const c = { ...n };
      if (edit.text.trim()) c[edit.k] = { ...(n[edit.k] ?? {}), title: edit.title || t('notas'), text: edit.text, updatedAt: new Date().toISOString() };
      else delete c[edit.k];
      return c;
    });
    setEdit(null);
  };
  return (
    <div className="stack">
      <PageHead back title={t('notas')} actions={<button className="btn sm primary" onClick={() => setEdit({ k: 'free:' + Date.now(), title: '', text: '' })}><Icon name="plus" size={16} /> {t('newNote')}</button>} />
      {list.length === 0 && <p className="empty">{t('noNotes')}</p>}
      {list.map(([k, n]) => (
        <div key={k} className="card">
          <div className="row between nowrap">
            {n.link ? <Link to={n.link}><h3 style={{ margin: 0 }}>{n.title}</h3></Link> : <h3 style={{ margin: 0 }}>{n.title}</h3>}
            <div className="row nowrap">
              <button className="iconbtn plain" onClick={() => setEdit({ k, title: n.title, text: n.text })} aria-label={t('edit')}><Icon name="note" size={18} /></button>
              <button className="iconbtn plain" onClick={() => confirm(t('confirmDelete')) && setNotes((all) => { const c = { ...all }; delete c[k]; return c; })} aria-label={t('delete')}><Icon name="trash" size={18} /></button>
            </div>
          </div>
          <p className="small" style={{ whiteSpace: 'pre-wrap', margin: '8px 0 0' }}>{n.text}</p>
          <p className="tiny muted" style={{ margin: '6px 0 0' }}>{new Date(n.updatedAt).toLocaleString()}</p>
        </div>
      ))}
      {edit && (
        <Sheet title={t('notas')} onClose={() => setEdit(null)}>
          <div className="stack">
            {edit.k.startsWith('free:') && <input className="input" placeholder={t('title')} value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} />}
            <textarea className="input" style={{ minHeight: 200 }} autoFocus value={edit.text} placeholder={t('notePlaceholder')} onChange={(e) => setEdit({ ...edit, text: e.target.value })} />
            <button className="btn primary block" onClick={save}>{t('save')}</button>
          </div>
        </Sheet>
      )}
    </div>
  );
}
