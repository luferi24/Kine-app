import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TOPICS, topicById } from '../content/topics';
import { areaById } from '../content/areas';
import { useApp } from '../lib/app';
import { AreaChips } from '../components/AreaChips';
import { PageHead } from '../components/PageHead';
import { Icon } from '../components/Icon';
import { FavButton } from '../components/FavButton';
import { NoteBox } from '../components/NoteBox';
import { Prose } from '../components/Prose';
import { RemoteList } from '../components/RemoteList';
import { UploadSheet } from '../components/UploadSheet';
import { AreaTag } from '../components/AreaTag';

export function MateriaList() {
  const { t, p, area } = useApp();
  const [up, setUp] = useState(false);
  const list = TOPICS.filter((x) => area === 'all' || x.area === area);
  return (
    <div>
      <PageHead title={t('materia')} kicker="GoKine" />
      <AreaChips />
      <div className="section-title"><Icon name="book" size={18} /><h2>{t('baseContent')}</h2></div>
      <div className="grid auto">
        {list.map((x) => {
          const a = areaById(x.area);
          return (
            <Link key={x.id} to={`/materia/${x.id}`} className="card hover list-item" style={{ ['--c' as string]: a.color }}>
              <div className="ic"><Icon name={a.icon} /></div>
              <div className="grow">
                <h3>{p(x.title)}</h3>
                <p>{p(x.summary)}</p>
              </div>
            </Link>
          );
        })}
      </div>
      {list.length === 0 && <p className="empty">{t('noResults')}</p>}
      <RemoteList section="materia" onUpload={() => setUp(true)} />
      <button className="fab no-print" onClick={() => setUp(true)} aria-label={t('uploadFile')}><Icon name="plus" size={26} /></button>
      {up && <UploadSheet section="materia" onClose={() => setUp(false)} />}
    </div>
  );
}

export function TopicPage() {
  const { id = '' } = useParams();
  const { t, p } = useApp();
  const topic = topicById(id);
  if (!topic) return <p className="empty">{t('noResults')}</p>;
  return (
    <article className="stack">
      <PageHead back title={p(topic.title)} sub={p(topic.summary)} actions={<FavButton k={`topic:${topic.id}`} />} />
      <div><AreaTag id={topic.area} /></div>
      {topic.sections.map((s, i) => (
        <section key={i} className="card">
          <h2>{p(s.h)}</h2>
          <Prose text={p(s.body)} />
        </section>
      ))}
      <section className="card">
        <h3>{t('references')}</h3>
        <ol className="refs">
          {topic.refs.map((r) => <li key={r}>{r}</li>)}
        </ol>
      </section>
      <NoteBox k={`topic:${topic.id}`} title={p(topic.title)} link={`/materia/${topic.id}`} />
    </article>
  );
}
