import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../lib/app';
import { useRemoteIndex, deleteItem } from '../lib/remote';
import { PageHead } from '../components/PageHead';
import { AreaChips } from '../components/AreaChips';
import { Icon } from '../components/Icon';
import { RemoteRow } from '../components/RemoteList';
import { RemoteMedia } from '../components/RemoteMedia';
import { UploadSheet } from '../components/UploadSheet';
import { FavButton } from '../components/FavButton';
import { NoteBox } from '../components/NoteBox';
import { AreaTag } from '../components/AreaTag';
import { AiStudy } from '../components/AiStudy';
import { soundById } from '../content/sounds';
import type { Section } from '../lib/types';

export function BibliotecaPage() {
  const { t, area } = useApp();
  const { items, loading } = useRemoteIndex();
  const [sec, setSec] = useState<Section | 'all'>('all');
  const [up, setUp] = useState(false);
  const list = items.filter((i) => (sec === 'all' || i.section === sec) && (area === 'all' || i.area === area));
  const secs: (Section | 'all')[] = ['all', 'materia', 'ejercicios', 'modelos', 'ruidos'];
  const label = (s: Section | 'all') => (s === 'all' ? t('all') : s === 'ruidos' ? t('ruidosShort') : s === 'modelos' ? t('modelosShort') : t(s));
  return (
    <div>
      <PageHead title={t('biblioteca')} kicker="GoKine" />
      <AreaChips />
      <div className="tabs">
        {secs.map((s) => <button key={s} className={sec === s ? 'active' : ''} onClick={() => setSec(s)}>{label(s)}</button>)}
      </div>
      <div className="grid auto">{list.map((it) => <RemoteRow key={it.id} it={it} />)}</div>
      {!loading && list.length === 0 && (
        <button className="card hover empty" style={{ width: '100%' }} onClick={() => setUp(true)}>
          <Icon name="upload" /> <div>{t('uploadFile')}</div>
        </button>
      )}
      <button className="fab no-print" onClick={() => setUp(true)} aria-label={t('uploadFile')}><Icon name="plus" size={26} /></button>
      {up && <UploadSheet section={sec === 'all' ? undefined : sec} onClose={() => setUp(false)} />}
    </div>
  );
}

export function RemoteItemPage() {
  const { id = '' } = useParams();
  const { t, p, toast } = useApp();
  const nav = useNavigate();
  const { items, loading } = useRemoteIndex();
  const it = items.find((i) => i.id === id);
  if (!it) return <p className="empty">{loading ? t('loading') : t('noResults')}</p>;
  const soundType = it.extra?.soundType ? soundById(String(it.extra.soundType)) : undefined;

  const remove = async () => {
    if (!confirm(t('confirmDeleteFile'))) return;
    await deleteItem(it);
    toast(t('delete') + ' ✓');
    nav(-1);
  };

  return (
    <article className="stack">
      <PageHead back title={it.title} sub={new Date(it.createdAt).toLocaleDateString()} actions={<FavButton k={`remote:${it.id}`} />} />
      <div className="row">
        <AreaTag id={it.area} />
        {soundType && <span className="tag">{p(soundType.name)}</span>}
      </div>
      {it.description && <div className="card"><p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{it.description}</p></div>}
      <AiStudy item={it} />
      <div className="card"><RemoteMedia item={it} /></div>
      {it.source && <div className="card"><h3>{t('source')}</h3><p className="small muted" style={{ margin: 0 }}>{it.source}</p></div>}
      <NoteBox k={`remote:${it.id}`} title={it.title} link={`/biblioteca/${it.id}`} />
      <button className="btn danger sm no-print" onClick={remove} style={{ alignSelf: 'flex-start' }}>
        <Icon name="trash" size={16} /> {t('delete')}
      </button>
    </article>
  );
}
