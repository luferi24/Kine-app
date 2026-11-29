import { useEffect, useRef, useState } from 'react';
import { zipSync, unzipSync, strToU8, strFromU8 } from 'fflate';
import { useApp } from '../lib/app';
import { usePersistent, exportBackup, importBackup, downloadText } from '../lib/storage';
import { offlineStats, formatBytes, allItemsWithFiles, restoreItems } from '../lib/remote';
import { testGemini, DEFAULT_MODEL } from '../lib/ai';
import { PageHead } from '../components/PageHead';
import { Icon } from '../components/Icon';
import { aiErrorText } from '../components/AiStudy';
import type { RemoteItem } from '../lib/types';

function downloadBlob(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function AjustesPage() {
  const { t, lang, setLang, theme, setTheme, toast } = useApp();
  const [key, setKey] = usePersistent<string>('geminiKey', '');
  const [model, setModel] = usePersistent<string>('geminiModel', '');
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [off, setOff] = useState<{ count: number; bytes: number; quota: number } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    offlineStats().then(setOff);
  }, []);

  const test = async () => {
    setStatus(t('loading'));
    const r = await testGemini(key, model);
    setStatus(r === 'ok' ? t('keyOk') : '✗ ' + aiErrorText(t, r));
  };

  const date = new Date().toISOString().slice(0, 10);

  const exportFull = async () => {
    setBusy(true);
    try {
      const { items, files } = await allItemsWithFiles();
      const z: Record<string, Uint8Array> = {
        'gokine-respaldo.json': strToU8(exportBackup()),
        'archivos.json': strToU8(JSON.stringify(items))
      };
      for (const [k, b] of Object.entries(files)) z['archivos/' + k] = new Uint8Array(await b.arrayBuffer());
      downloadBlob(`gokine-respaldo-completo-${date}.zip`, new Blob([zipSync(z, { level: 0 })], { type: 'application/zip' }));
    } catch (e) {
      toast(`${t('error')}: ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  const onImport = async (f: File) => {
    setBusy(true);
    try {
      if (f.name.toLowerCase().endsWith('.zip')) {
        const z = unzipSync(new Uint8Array(await f.arrayBuffer()));
        if (z['gokine-respaldo.json']) importBackup(strFromU8(z['gokine-respaldo.json']));
        const items: RemoteItem[] = z['archivos.json'] ? JSON.parse(strFromU8(z['archivos.json'])) : [];
        const files: Record<string, Blob> = {};
        for (const it of items) {
          const data = it.fileId && z['archivos/' + it.fileId];
          if (data) files[it.fileId!] = new Blob([data], { type: it.mime || 'application/octet-stream' });
        }
        await restoreItems(items, files);
      } else {
        importBackup(await f.text());
      }
      toast(t('imported'));
      setTimeout(() => location.reload(), 700);
    } catch {
      toast(t('error'));
    } finally {
      setBusy(false);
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
              <option value="dark">{t('themeDark')}</option>
              <option value="light">{t('themeLight')}</option>
              <option value="auto">{t('themeAuto')}</option>
            </select>
          </label>
        </div>
      </section>

      <section className="card stack">
        <h2><Icon name="cards" size={18} /> {t('ai')} (Gemini)</h2>
        <p className="small muted" style={{ margin: 0 }}>{t('geminiHint')}</p>
        <a className="btn sm" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" style={{ alignSelf: 'flex-start' }}>
          <Icon name="link" size={16} /> {t('getKey')}
        </a>
        <label className="field">
          {t('geminiKey')}
          <input className="input" type="password" autoComplete="off" placeholder="AIza… / AQ.…" value={key} onChange={(e) => setKey(e.target.value.trim())} />
        </label>
        <details>
          <summary className="small muted">{t('geminiModel')} ({t('optional')})</summary>
          <input className="input mt" placeholder={DEFAULT_MODEL} value={model} onChange={(e) => setModel(e.target.value.trim())} />
        </details>
        <div className="row">
          <button className="btn primary" onClick={test} disabled={!key}><Icon name="refresh" size={18} /> {t('testConnection')}</button>
          {status && <span className="small">{status}</span>}
        </div>
        <p className="tiny muted" style={{ margin: 0 }}>{t('privacyWarn')}</p>
      </section>

      <section className="card stack">
        <h2><Icon name="download" size={18} /> {t('backup')}</h2>
        <p className="small muted" style={{ margin: 0 }}>{t('backupHint')}</p>
        {off && <p className="small" style={{ margin: 0 }}>{t('storageUsed')}: {off.count} {t('items')} · {formatBytes(off.bytes) || '0 B'}{off.quota ? ` / ${formatBytes(off.quota)}` : ''}</p>}
        <div className="row">
          <button className="btn primary" onClick={exportFull} disabled={busy}><Icon name="download" size={18} /> {t('exportFull')}</button>
          <button className="btn" onClick={() => downloadText(`gokine-respaldo-${date}.json`, exportBackup())}><Icon name="download" size={18} /> {t('exportLight')}</button>
          <button className="btn" onClick={() => fileRef.current?.click()} disabled={busy}><Icon name="upload" size={18} /> {t('importBackup')}</button>
          <input ref={fileRef} type="file" accept="application/json,.json,application/zip,.zip" hidden onChange={(e) => e.target.files?.[0] && onImport(e.target.files[0])} />
        </div>
        {busy && <div className="row"><span className="spinner" /> <span className="small">{t('loading')}</span></div>}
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
