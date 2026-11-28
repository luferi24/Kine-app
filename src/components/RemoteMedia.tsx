import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { fetchFile, fileKind, driveLink, formatBytes } from '../lib/remote';
import { useApp } from '../lib/app';
import type { RemoteItem } from '../lib/types';
import { Icon } from './Icon';
import { AudioPlayer } from './AudioPlayer';

const PdfViewer = lazy(() => import('./PdfViewer').then((m) => ({ default: m.PdfViewer })));

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  return m ? m[1] : null;
}

/** Muestra el contenido de un archivo compartido según su tipo. */
export function RemoteMedia({ item, compact = false }: { item: RemoteItem; compact?: boolean }) {
  const { t } = useApp();
  const kind = fileKind(item.mime, item.fileName);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const load = useCallback(() => fetchFile(item), [item]);
  const needsBlob = item.fileId && kind !== 'audio' && kind !== 'model';

  useEffect(() => {
    if (!needsBlob) return;
    let u: string | null = null;
    let alive = true;
    setLoading(true);
    setErr(null);
    load()
      .then((b) => {
        if (!alive) return;
        setBlob(b);
        u = URL.createObjectURL(b);
        setUrl(u);
      })
      .catch((e) => alive && setErr(String(e.message || e)))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
      if (u) URL.revokeObjectURL(u);
    };
  }, [load, needsBlob]);

  const yt = item.link ? youtubeId(item.link) : null;

  return (
    <div className="stack">
      {yt && (
        <div style={{ aspectRatio: '16/9', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)' }}>
          <iframe
            title={item.title}
            src={`https://www.youtube-nocookie.com/embed/${yt}`}
            style={{ width: '100%', height: '100%', border: 0 }}
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
      {item.link && !yt && (
        <a className="btn" href={item.link} target="_blank" rel="noopener noreferrer">
          <Icon name="link" size={18} /> {item.link.replace(/^https?:\/\//, '').slice(0, 48)}
        </a>
      )}
      {item.fileId && kind === 'audio' && <AudioPlayer load={load} />}
      {loading && <p className="muted small">{t('loading')}</p>}
      {err && (
        <p className="small" style={{ color: 'var(--danger)' }}>
          {t('error')}: {err === 'offline' || !navigator.onLine ? t('offline') : err}
        </p>
      )}
      {url && kind === 'image' && <img src={url} alt={item.title} style={{ borderRadius: 12, maxHeight: compact ? 240 : undefined, objectFit: 'contain' }} />}
      {url && kind === 'video' && <video src={url} controls playsInline style={{ borderRadius: 12, width: '100%' }} />}
      {blob && kind === 'pdf' && !compact && (
        <Suspense fallback={<p className="muted small">{t('loading')}</p>}>
          <PdfViewer blob={blob} />
        </Suspense>
      )}
      {blob && kind === 'text' && <TextView blob={blob} />}
      {item.fileId && (kind === 'other' || (kind === 'pdf' && compact)) && <p className="notice info">{t('previewNA')}</p>}
      {item.fileId && (
        <div className="row">
          {url && (
            <a className="btn sm" href={url} download={item.fileName || item.title}>
              <Icon name="download" size={16} /> {t('download')} {formatBytes(item.size)}
            </a>
          )}
          <a className="btn sm ghost" href={driveLink(item.fileId)} target="_blank" rel="noopener noreferrer">
            <Icon name="cloud" size={16} /> {t('openDrive')}
          </a>
        </div>
      )}
    </div>
  );
}

function TextView({ blob }: { blob: Blob }) {
  const [txt, setTxt] = useState('');
  useEffect(() => {
    blob.text().then(setTxt);
  }, [blob]);
  return <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }} className="card">{txt}</pre>;
}
