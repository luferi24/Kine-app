import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../lib/app';
import { useRemoteIndex } from '../lib/remote';
import { search } from '../lib/search';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/PageHead';

export function SearchPage() {
  const { t, lang } = useApp();
  const { items } = useRemoteIndex();
  const [q, setQ] = useState('');
  const hits = search(q, lang, items);
  return (
    <div className="stack">
      <PageHead back title={t('buscar')} />
      <div className="searchbar">
        <Icon name="search" size={18} />
        <input className="input" autoFocus type="search" value={q} placeholder={t('searchPlaceholder')} onChange={(e) => setQ(e.target.value)} />
      </div>
      {q.trim().length > 1 && hits.length === 0 && <p className="empty">{t('noResults')}</p>}
      {hits.map((h) => (
        <Link key={h.key} to={h.href} className="card hover list-item">
          <div className="ic"><Icon name={h.kind} /></div>
          <div className="grow"><h3>{h.title}</h3><p>{h.sub}</p></div>
        </Link>
      ))}
    </div>
  );
}
