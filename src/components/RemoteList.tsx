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
          {p(a.short)} · {new Date(it.createdAt).toLocaleDateString()} {it.size ? '· ' + formatBytes(it.size) : ''}
        </p>
        {it.ai?.status === 'done' && <span className="tag" style={{ marginTop: 4 }}>IA ✓</span>}
        {it.ai?.status === 'pending' && <span className="tag" style={{ marginTop: 4, ['--c' as string]: '#fbbf24' }}>IA…</span>}
      </div>
      <Icon name="chevron" size={18} className="muted" />
    </Link>
  );
}

export function RemoteList({ section, onUpload }: { section: Section; onUpload: () => void }) {
  const { t, area } = useApp();
  const { items } = useRemoteIndex();
  const list = filterRemote(items, section, area).filter((i) => !i.extra?.linkTo);
  return (
    <>
      <div className="section-title">
        <Icon name="file" size={18} />
        <h2>{t('sharedFiles')}</h2>
      </div>
      <div className="grid auto">
        {list.map((it) => (
          <RemoteRow key={it.id} it={it} />
        ))}
      </div>
      {list.length === 0 && (
        <button className="card hover empty" style={{ width: '100%' }} onClick={onUpload}>
          <Icon name="upload" /> <div>{t('uploadFile')}</div>
        </button>
      )}
    </>
  );
}
