import { useCallback, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MODELS, modelById } from '../content/models';
import { areaById } from '../content/areas';
import { useApp } from '../lib/app';
import { AreaChips } from '../components/AreaChips';
import { PageHead } from '../components/PageHead';
import { Icon } from '../components/Icon';
import { FavButton } from '../components/FavButton';
import { NoteBox } from '../components/NoteBox';
import { ModelViewer, type ViewerPart } from '../components/ModelViewer';
import { UploadSheet } from '../components/UploadSheet';
import { RemoteList } from '../components/RemoteList';
import { AreaTag } from '../components/AreaTag';
import { useRemoteIndex, fetchFile } from '../lib/remote';

export function ModelosList() {
  const { t, p, area } = useApp();
  const [up, setUp] = useState(false);
  const list = MODELS.filter((m) => area === 'all' || m.area === area);
  return (
    <div>
      <PageHead title={t('modelos')} kicker="GoKine" />
      <AreaChips />
      <div className="section-title"><Icon name="cube" size={18} /><h2>{t('baseContent')}</h2></div>
      <div className="grid auto">
        {list.map((m) => {
          const a = areaById(m.area);
          return (
            <Link key={m.id} to={`/modelos/${m.id}`} className="card hover list-item" style={{ ['--c' as string]: a.color }}>
              <div className="ic"><Icon name="cube" /></div>
              <div className="grow">
                <h3>{p(m.name)}</h3>
                <p>{p(m.description)}</p>
                <p className="tiny">{t('schematic')} · {m.parts.length} {t('parts').toLowerCase()}</p>
              </div>
            </Link>
          );
        })}
      </div>
      {list.length === 0 && <p className="empty">{t('noResults')}</p>}
      <RemoteList section="modelos" onUpload={() => setUp(true)} />
      <button className="fab no-print" onClick={() => setUp(true)} aria-label={t('uploadFile')}><Icon name="plus" size={26} /></button>
      {up && <UploadSheet section="modelos" onClose={() => setUp(false)} />}
    </div>
  );
}

function parsePartsText(txt = ''): Record<string, string> {
  const out: Record<string, string> = {};
  txt.split('\n').forEach((l) => {
    const i = l.indexOf(':');
    if (i > 0) out[l.slice(0, i).trim()] = l.slice(i + 1).trim();
  });
  return out;
}

export function ModelPage() {
  const { id = '' } = useParams();
  const { t, p } = useApp();
  const { items } = useRemoteIndex();
  const [sel, setSel] = useState<string | null>(null);
  const [detected, setDetected] = useState<string[]>([]);
  const base = modelById(id);
  const remote = id.startsWith('r:') ? items.find((i) => 'r:' + i.id === id) : undefined;
  const loadBlob = useCallback(() => fetchFile(remote!), [remote?.fileId]); // eslint-disable-line react-hooks/exhaustive-deps

  const parts: ViewerPart[] = useMemo(() => {
    if (base) return base.parts.map((x) => ({ id: x.id, name: p(x.name), desc: p(x.desc) }));
    const map = parsePartsText(String(remote?.extra?.partsText ?? ''));
    return detected.map((d) => ({ id: d, name: d.replace(/[_-]+/g, ' '), desc: map[d] ?? '' }));
  }, [base, remote, detected, p]);

  if (!base && !remote) return <p className="empty">{t('noResults')}</p>;
  const title = base ? p(base.name) : remote!.title;
  const key = base ? `model:${base.id}` : `remote:${remote!.id}`;

  return (
    <article className="stack">
      <PageHead back title={title} sub={base ? p(base.description) : remote!.description} actions={<FavButton k={key} />} />
      <div className="row">
        <AreaTag id={base ? base.area : remote!.area} />
        {base && <span className="tag" style={{ ['--c' as string]: '#94a3b8' }}>{t('schematic')}</span>}
        {remote?.author && <span className="tag" style={{ ['--c' as string]: '#94a3b8' }}>{remote.author}</span>}
      </div>
      {base ? (
        <ModelViewer builder={base.builder} parts={parts} selected={sel} onSelect={setSel} />
      ) : (
        <ModelViewer loadBlob={loadBlob} parts={parts} selected={sel} onSelect={setSel} onPartsDetected={setDetected} />
      )}
      <div className="card">
        <h3>{t('parts')}</h3>
        <div className="parts-list">
          {parts.map((x) => (
            <button key={x.id} className={'chip' + (sel === x.id ? ' active' : '')} onClick={() => { setSel(sel === x.id ? null : x.id); document.querySelector('.viewer')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>
              {x.name}
            </button>
          ))}
        </div>
      </div>
      {remote?.source && <p className="small muted">{t('source')}: {remote.source}</p>}
      <NoteBox k={key} title={title} link={`/modelos/${id}`} />
    </article>
  );
}
