import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Icon } from './Icon';
import { useApp } from '../lib/app';

const LOGO = import.meta.env.BASE_URL + 'icons/logo.svg';

export function Layout() {
  const { t, lang, setLang } = useApp();
  const loc = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  const main = [
    { to: '/', icon: 'home', label: t('home'), end: true },
    { to: '/materia', icon: 'book', label: t('materia') },
    { to: '/ejercicios', icon: 'dumbbell', label: t('ejercicios') },
    { to: '/modelos', icon: 'cube', label: t('modelosShort') },
    { to: '/ruidos', icon: 'wave', label: t('ruidosShort') }
  ];
  const extra = [
    { to: '/estudio', icon: 'cards', label: t('estudio') },
    { to: '/pauta', icon: 'print', label: t('pauta') },
    { to: '/biblioteca', icon: 'library', label: t('biblioteca') },
    { to: '/favoritos', icon: 'star', label: t('favoritos') },
    { to: '/notas', icon: 'note', label: t('notas') },
    { to: '/ajustes', icon: 'settings', label: t('ajustes') }
  ];

  return (
    <div className="app">
      <nav className="sidenav" aria-label="GoKine">
        <Link to="/" className="brand">
          <img src={LOGO} alt="" />
          <b>GO<span>KINE</span></b>
        </Link>
        {main.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end}>
            <Icon name={n.icon} /> {n.to === '/modelos' ? t('modelos') : n.to === '/ruidos' ? t('ruidos') : n.label}
          </NavLink>
        ))}
        <div className="sep" />
        {extra.map((n) => (
          <NavLink key={n.to} to={n.to}>
            <Icon name={n.icon} /> {n.label}
          </NavLink>
        ))}
      </nav>
      <div className="content-col">
        <header className="topbar no-print">
          <Link to="/" className="brand mobile-only">
            <img src={LOGO} alt="" />
            <b>GO<span>KINE</span></b>
          </Link>
          <div className="spacer" />
          <Link to="/buscar" className="iconbtn" aria-label={t('buscar')}><Icon name="search" /></Link>
          <button className="iconbtn" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} aria-label={t('language')} title={t('language')}>
            <span style={{ fontSize: 12, fontWeight: 700 }}>{lang.toUpperCase()}</span>
          </button>
          <Link to="/menu" className="iconbtn mobile-menu" aria-label={t('menu')}><Icon name="menu" /></Link>
        </header>
        <main className="main">
          <Outlet />
        </main>
      </div>
      <nav className="bottomnav no-print" aria-label="GoKine">
        {main.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end}>
            <Icon name={n.icon} />
            <span>{n.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export function MenuPage() {
  const { t } = useApp();
  const items = [
    { to: '/estudio', icon: 'cards', label: t('estudio'), sub: `${t('flashcards')} · ${t('quiz')}` },
    { to: '/pauta', icon: 'print', label: t('pauta'), sub: t('print') },
    { to: '/biblioteca', icon: 'library', label: t('biblioteca'), sub: t('sharedFiles') },
    { to: '/favoritos', icon: 'star', label: t('favoritos'), sub: '' },
    { to: '/notas', icon: 'note', label: t('notas'), sub: '' },
    { to: '/buscar', icon: 'search', label: t('buscar'), sub: '' },
    { to: '/ajustes', icon: 'settings', label: t('ajustes'), sub: `${t('language')} · ${t('theme')} · ${t('backup')}` }
  ];
  return (
    <div className="stack">
      <h1>{t('menu')}</h1>
      {items.map((i) => (
        <Link key={i.to} to={i.to} className="card hover list-item">
          <div className="ic"><Icon name={i.icon} /></div>
          <div className="grow"><h3>{i.label}</h3>{i.sub && <p>{i.sub}</p>}</div>
          <Icon name="chevron" size={18} className="muted" />
        </Link>
      ))}
    </div>
  );
}
