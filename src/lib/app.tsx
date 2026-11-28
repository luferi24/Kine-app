import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { usePersistent } from './storage';
import { tr, pick, pickList, type Key } from './i18n';
import type { AreaId, L, LList, Lang } from './types';

type ThemePref = 'auto' | 'dark' | 'light';

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: ThemePref;
  setTheme: (t: ThemePref) => void;
  t: (k: Key) => string;
  p: (v: L | string | undefined) => string;
  pl: (v: LList | undefined) => string[];
  favorites: string[];
  toggleFav: (key: string) => void;
  isFav: (key: string) => boolean;
  area: AreaId | 'all';
  setArea: (a: AreaId | 'all') => void;
  toast: (msg: string) => void;
}

const AppCtx = createContext<Ctx | null>(null);

function readTheme(): ThemePref {
  try {
    const v = localStorage.getItem('gokine.theme');
    return v === 'auto' || v === 'light' ? v : 'dark';
  } catch {
    return 'dark';
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const initialLang: Lang = 'es';
  const [lang, setLang] = usePersistent<Lang>('lang', initialLang);
  const [theme, setThemeState] = useState<ThemePref>(readTheme);
  const [favorites, setFavorites] = usePersistent<string[]>('favorites', []);
  const [area, setArea] = usePersistent<AreaId | 'all'>('area', 'all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setTheme = (t: ThemePref) => {
    setThemeState(t);
    try {
      localStorage.setItem('gokine.theme', t);
    } catch { /* */ }
    if (t === 'auto') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = t;
  };

  useEffect(() => {
    if (!toastMsg) return;
    const id = setTimeout(() => setToastMsg(null), 2600);
    return () => clearTimeout(id);
  }, [toastMsg]);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      theme,
      setTheme,
      t: (k) => tr(lang, k),
      p: (v) => pick(lang, v),
      pl: (v) => pickList(lang, v),
      favorites,
      toggleFav: (key) =>
        setFavorites((f) => (f.includes(key) ? f.filter((x) => x !== key) : [key, ...f])),
      isFav: (key) => favorites.includes(key),
      area,
      setArea,
      toast: setToastMsg
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang, theme, favorites, area]
  );

  return (
    <AppCtx.Provider value={value}>
      {children}
      {toastMsg && (
        <div className="toast" role="status">
          {toastMsg}
        </div>
      )}
    </AppCtx.Provider>
  );
}

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error('AppProvider missing');
  return c;
}
