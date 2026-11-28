import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../lib/app';
import { usePersistent, exportBackup, importBackup, downloadText, writeLS } from '../lib/storage';
import { ping, checkCode, refreshIndex, offlineStats, clearOffline, formatBytes, getApiUrl } from '../lib/remote';
import { DEFAULT_API_URL } from '../config';
import { PageHead } from '../components/PageHead';
import { Icon } from '../components/Icon';

export function AjustesPage() {
  const { t, lang, setLang, theme, setTheme, toast } = useApp();
  const [apiUrl, setApiUrl] = usePersistent<string>('apiUrl', '');
  const [code, setCode] = usePersistent<string>('uploadCode', '');
  const [name, setName] = usePersistent<string>('authorName', '');
  const [urlDraft, setUrlDraft] = useState(apiUrl || DEFAULT_API_URL);
  const [status, setStatus] = useState<string | null>(null);
  const [withCode, setWithCode] = useState(false);
  const [off, setOff] = useState<{ count: number; bytes: number } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    offlineStats().then(setOff);
  }, []);

  const test = async () => {
    const u = urlDraft.trim();
    setStatus(t('loading'));
    const ok = await ping(u);
    if (!ok) return setStatus('✗ ' + t('error'));
    setApiUrl(u);
    let msg = '✓ ' + t('connected');
    if (code) {
      const role = await checkCode(code);
      msg += role ? ` · ${t('uploadCode')} ✓${role === 'admin' ? ' (admin)' : ''}` : ` · ${t('uploadCode')} ✗`;
    }
    setStatus(msg);
    refreshIndex();
  };

  const invite = async () => {
    const base = location.href.split('#')[0];
    const params = new URLSearchParams({ api: getApiUrl() });
    if (withCode && code) params.set('code', code);
    const link = `${base}#/setup?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(link);
      toast(t('copied'));
    } catch {
      prompt(t('shareSetup'), link);
    }
  };

  const onImport = async (f: File) => {
    try {
      importBackup(await f.text());
      toast(t('imported'));
      setTimeout(() => location.reload(), 600);
    } catch {
      toast(t('error'));
    }
  };

  return (
    <div className="stack">
      <PageHead back title={t('ajustes')} />

      <section className="card stack">
        <div className="grid cols-2">
          <label className="field">
            {t('language')}
            <select className="input" value={lang} onChange={(e) => setLang(e.target.value as 'es' | 'en')}>
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </label>
          <label className="field">
            {t('theme')}
            <select className="input" value={theme} onChange={(e) => setTheme(e.target.value as 'auto' | 'dark' | 'light')}>
              <option value="auto">{t('themeAuto')}</option>
              <option value="dark">{t('themeDark')}</option>
              <option value="light">{t('themeLight')}</option>
            </select>
          </label>
        </div>
      </section>

      <section className="card stack">
        <h2><Icon name="cloud" size={18} /> {t('sharedLibrary')}</h2>
        <label className="field">
          {t('apiUrl')}
          <input className="input" type="url" placeholder="https://script.google.com/macros/s/…/exec" value={urlDraft} onChange={(e) => setUrlDraft(e.target.value)} />
        </label>
        <label className="field">
          {t('uploadCode')}
          <input className="input" type="password" autoComplete="off" value={code} onChange={(e) => setCode(e.target.value)} />
        </label>
        <label className="field">
          {t('yourName')}
          <input className="input" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} />
        </label>
        <div className="row">
          <button className="btn primary" onClick={test} disabled={!urlDraft.trim()}><Icon name="refresh" size={18} /> {t('testConnection')}</button>
          {status && <span className="small">{status}</span>}
        </div>
        {getApiUrl() && (
          <div className="notice info stack" style={{ gap: 8, flexDirection: 'column' }}>
            <span>{t('shareSetupHint')}</span>
            <label className="row small"><input type="checkbox" checked={withCode} onChange={(e) => setWithCode(e.target.checked)} /> {t('includeCode')}</label>
            <button className="btn sm" onClick={invite} style={{ alignSelf: 'flex-start' }}><Icon name="link" size={16} /> {t('shareSetup')}</button>
          </div>
        )}
        <p className="tiny muted" style={{ margin: 0 }}>{t('privacyWarn')}</p>
      </section>

      <section className="card stack">
        <h2><Icon name="download" size={18} /> {t('backup')}</h2>
        <p className="small muted" style={{ margin: 0 }}>{t('backupHint')}</p>
        <div className="row">
          <button className="btn" onClick={() => downloadText(`gokine-respaldo-${new Date().toISOString().slice(0, 10)}.json`, exportBackup())}>
            <Icon name="download" size={18} /> {t('exportBackup')}
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}><Icon name="upload" size={18} /> {t('importBackup')}</button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && onImport(e.target.files[0])} />
        </div>
      </section>

      <section className="card stack">
        <h2><Icon name="offline" size={18} /> {t('offlineStorage')}</h2>
        <p className="small muted" style={{ margin: 0 }}>{off ? `${off.count} · ${formatBytes(off.bytes) || '0 B'}` : '…'}</p>
        <button className="btn sm danger" style={{ alignSelf: 'flex-start' }} onClick={async () => { await clearOffline(); setOff(await offlineStats()); }}>
          <Icon name="trash" size={16} /> {t('clearOffline')}
        </button>
      </section>

      <section className="card stack">
        <h2><Icon name="home" size={18} /> {t('installApp')}</h2>
        <p className="small muted" style={{ margin: 0 }}>{t('installHint')}</p>
      </section>

      <section className="card">
        <h2>{t('about')}</h2>
        <p className="small">{t('disclaimer')}</p>
        <p className="tiny muted" style={{ margin: 0 }}>{t('soundCredit')}</p>
      </section>
    </div>
  );
}

/** Enlace de invitación: #/setup?api=...&code=... */
export function SetupPage() {
  const { t, toast } = useApp();
  const [sp] = useSearchParams();
  const nav = useNavigate();
  useEffect(() => {
    const api = sp.get('api');
    const code = sp.get('code');
    if (api && /^https:\/\/script\.google(usercontent)?\.com\//.test(api)) {
      writeLS('apiUrl', api);
      if (code) writeLS('uploadCode', code);
      refreshIndex();
      toast(t('setupDone'));
    }
    nav('/ajustes', { replace: true });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <p className="empty">{t('loading')}</p>;
}
