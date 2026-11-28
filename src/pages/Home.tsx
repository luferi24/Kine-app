import { Link, useNavigate } from 'react-router-dom';
import { AREAS } from '../content/areas';
import { TOPICS } from '../content/topics';
import { EXERCISES } from '../content/exercises';
import { MODELS } from '../content/models';
import { SOUNDS } from '../content/sounds';
import { useApp } from '../lib/app';
import { Icon } from '../components/Icon';
import { useRemoteIndex } from '../lib/remote';
import { RemoteRow } from '../components/RemoteList';

export function Home() {
  const { t, p, setArea } = useApp();
  const nav = useNavigate();
  const { items } = useRemoteIndex();
  const quick = [
    { to: '/materia', icon: 'book', label: t('materia'), n: TOPICS.length },
    { to: '/ejercicios', icon: 'dumbbell', label: t('ejercicios'), n: EXERCISES.length },
    { to: '/modelos', icon: 'cube', label: t('modelos'), n: MODELS.length },
    { to: '/ruidos', icon: 'wave', label: t('ruidos'), n: SOUNDS.length },
    { to: '/estudio', icon: 'cards', label: t('estudio'), n: null },
    { to: '/pauta', icon: 'print', label: t('pauta'), n: null }
  ];
  return (
    <div>
      <section className="card hero glow mb">
        <span className="corner tl" />
        <span className="corner br" />
        <div className="kicker">GoKine · {t('appTagline')}</div>
        <h1 style={{ marginTop: 6 }}>{t('welcome')}</h1>
        <p className="muted" style={{ maxWidth: 520 }}>{t('welcomeSub')}</p>
        <Link to="/buscar" className="searchbar" style={{ display: 'block', maxWidth: 520 }}>
          <Icon name="search" size={18} />
          <div className="input muted" style={{ display: 'flex', alignItems: 'center' }}>{t('searchPlaceholder')}</div>
        </Link>
        <svg className="pulse" width="140" height="40" viewBox="0 0 140 40" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M0 22h30l8-14 10 26 10-20 6 8h76" />
        </svg>
      </section>

      <div className="section-title"><h2>{t('quickAccess')}</h2></div>
      <div className="grid cols-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
        {quick.map((q) => (
          <Link key={q.to} to={q.to} className="card hover area-tile">
            <div className="list-item"><div className="ic"><Icon name={q.icon} /></div></div>
            <b>{q.label}</b>
            {q.n != null && <span className="tiny muted">{q.n} {t('items')}</span>}
          </Link>
        ))}
      </div>

      <div className="section-title"><h2>{t('areas')}</h2></div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
        {AREAS.map((a) => {
          const n = TOPICS.filter((x) => x.area === a.id).length + EXERCISES.filter((x) => x.area === a.id).length;
          return (
            <button
              key={a.id}
              className="card hover area-tile"
              style={{ ['--c' as string]: a.color, textAlign: 'left' }}
              onClick={() => {
                setArea(a.id);
                nav('/materia');
              }}
            >
              <div className="list-item"><div className="ic"><Icon name={a.icon} /></div></div>
              <b>{p(a.name)}</b>
              <span className="tiny muted">{n} {t('items')}</span>
            </button>
          );
        })}
      </div>

      {items.length > 0 && (
        <>
          <div className="section-title"><h2>{t('recentUploads')}</h2></div>
          <div className="grid auto">
            {items.slice(0, 4).map((it) => <RemoteRow key={it.id} it={it} />)}
          </div>
        </>
      )}
      <p className="tiny muted mt" style={{ textAlign: 'center' }}>{t('disclaimer')}</p>
    </div>
  );
}
