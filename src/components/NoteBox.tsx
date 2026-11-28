import { useEffect, useState } from 'react';
import { usePersistent } from '../lib/storage';
import { useApp } from '../lib/app';
import { Icon } from './Icon';

export interface Note { text: string; title: string; updatedAt: string; link?: string }

export function useNotes() {
  return usePersistent<Record<string, Note>>('notes', {});
}

/** Nota personal asociada a un contenido. Se guarda sola al escribir. */
export function NoteBox({ k, title, link }: { k: string; title: string; link: string }) {
  const { t } = useApp();
  const [notes, setNotes] = useNotes();
  const [text, setText] = useState(notes[k]?.text ?? '');
  useEffect(() => {
    setText(notes[k]?.text ?? '');
  }, [k]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const id = setTimeout(() => {
      if ((notes[k]?.text ?? '') === text) return;
      setNotes((n) => {
        const c = { ...n };
        if (text.trim()) c[k] = { text, title, link, updatedAt: new Date().toISOString() };
        else delete c[k];
        return c;
      });
    }, 500);
    return () => clearTimeout(id);
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="card no-print">
      <div className="row mb" style={{ marginBottom: 8 }}>
        <Icon name="note" size={18} />
        <h3 style={{ margin: 0 }}>{t('noteOn')}</h3>
      </div>
      <textarea className="input" value={text} placeholder={t('notePlaceholder')} onChange={(e) => setText(e.target.value)} />
    </div>
  );
}
