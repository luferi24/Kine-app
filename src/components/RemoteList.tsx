import { Link } from 'react-router-dom';
import { useRemoteIndex, filterRemote, fileKind, formatBytes } from '../lib/remote';
import { useApp } from '../lib/app';
import { areaById } from '../content/areas';
import type { RemoteItem, Section } from '../lib/types';
import { Icon } from './Icon';

const kindIcon: Record<string, string> = { pdf: 'file', image: 'file', audio: 'headphones', video: 'play', model: 'cube', text: 'note', other: 'file' };

export function remoteHref(it: RemoteItem) {
  if (it.section === 'ejercicios' && it.extra?.linkTo) return `/ejercicios/${it.extra.linkTo}`;
  if (it.section === 'ejercicios') return `/ejercicios/r:${it.id}`;
  if (it.section === 'modelos' && it.fileId) return `/modelos/r:${it.id}`;
  return `/biblioteca/${it.id}`;
}

export function RemoteRow({ it }: { it: RemoteItem }) {
  const { p } = useApp();
  const a = areaById(it.area);
  const kind = it.fileId ? fileKind(it.mime, it.fileName) : it.link ? 'video' : 'note';
  return (
    <Link to={remoteHref(it)} className="card hover list-item" style={{ ['--c' as string]: a.color }}>
      <div className="ic"><Icon name={kindIcon[kind] ?? 'file'} /></div>
      <div className="grow">
        <h3>{it.title}</h3>
        <p>
          {p(a.short)} · {it.author || '—'} · {new Date(it.createdAt).toLocaleDateString()} {it.size ? '· ' + formatBytes(it.size) : ''}
        </p>
      </div>
      <Icon name="chevron" size={18} className="muted" />
    </Link>
  );
}

export function RemoteList({ section, onUpload }: { section: Section; onUpload: () => void }) {
  const { t, area } = useApp();
  const { items, loading, error, configured, refresh } = useRemoteIndex();
  const list = filterRemote(items, section, area).filter((i) => !i.extra?.linkTo);
  return (
    <>
      <div className="section-title">
        <Icon name="cloud" size={18} />
        <h2>{t('sharedFiles')}</h2>
        <button className="iconbtn plain" onClick={refresh} aria-label={t('retry')} disabled={loading}>
          <Icon name="refresh" size={18} />
        </button>
      </div>
      {!configured && <p className="notice info small">{t('notConfigured')}</p>}
      {configured && error && <p className="notice small">{error === 'offline' ? t('offline') : `${t('error')}: ${error}`}</p>}
      {configured && loading && list.length === 0 && <p className="muted small">{t('loading')}</p>}
      <div className="grid auto">
        {list.map((it) => (
          <RemoteRow key={it.id} it={it} />
        ))}
      </div>
      {configured && !loading && list.length === 0 && (
        <button className="card hover empty" style={{ width: '100%' }} onClick={onUpload}>
          <Icon name="upload" /> <div>{t('uploadFile')}</div>
        </button>
      )}
    </>
  );
}
