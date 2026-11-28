import { Link } from 'react-router-dom';
import { useApp } from '../lib/app';
import { usePauta, useSavedPautas, emptyPauta, type PautaItem } from '../lib/pauta';
import { PageHead } from '../components/PageHead';
import { Icon } from '../components/Icon';

export function PautaPage() {
  const { t, toast, lang } = useApp();
  const [pauta, setPauta] = usePauta();
  const [saved, setSaved] = useSavedPautas();

  const upd = (i: number, patch: Partial<PautaItem>) =>
    setPauta((pa) => ({ ...pa, items: pa.items.map((it, j) => (j === i ? { ...it, ...patch } : it)) }));
  const move = (i: number, d: number) =>
    setPauta((pa) => {
      const items = [...pa.items];
      const j = i + d;
      if (j < 0 || j >= items.length) return pa;
      [items[i], items[j]] = [items[j], items[i]];
      return { ...pa, items };
    });

  const asText = () => {
    const L = (es: string, en: string) => (lang === 'es' ? es : en);
    let s = `*${L('Pauta de ejercicios', 'Exercise plan')}*\n`;
    if (pauta.patient) s += `${t('patient')}: ${pauta.patient}\n`;
    s += `${t('date')}: ${pauta.date}\n\n`;
    pauta.items.forEach((it, i) => {
      s += `${i + 1}. *${it.name}*\n   ${it.sets} × ${it.reps} · ${t('rest')}: ${it.rest}${it.freq ? ` · ${it.freq}` : ''}\n`;
      if (it.notes) s += `   ${it.notes}\n`;
    });
    if (pauta.notes) s += `\n${pauta.notes}\n`;
    if (pauta.professional) s += `\n— ${pauta.professional}`;
    return s;
  };

  const share = async () => {
    const text = asText();
    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch { /* cancelado */ }
    }
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
  };

  const save = () => {
    const id = pauta.id ?? crypto.randomUUID();
    const p2 = { ...pauta, id };
    setPauta(p2);
    setSaved((s) => [p2, ...s.filter((x) => x.id !== id)].slice(0, 50));
    toast(t('savePlan') + ' ✓');
  };

  return (
    <div className="stack">
      <PageHead back title={t('pauta')} kicker="GoKine" />
      <div className="print-only">
        <h1>GoKine — {lang === 'es' ? 'Pauta de ejercicios' : 'Exercise plan'}</h1>
      </div>
      <div className="card">
        <div className="grid cols-2">
          <label className="field">{t('patient')}<input className="input" value={pauta.patient} onChange={(e) => setPauta({ ...pauta, patient: e.target.value })} /></label>
          <label className="field">{t('date')}<input className="input" type="date" value={pauta.date} onChange={(e) => setPauta({ ...pauta, date: e.target.value })} /></label>
        </div>
        <label className="field mt">{t('professional')}<input className="input" value={pauta.professional} onChange={(e) => setPauta({ ...pauta, professional: e.target.value })} /></label>
      </div>

      {pauta.items.length === 0 && (
        <div className="card empty">
          <p>{t('emptyPlan')}</p>
          <Link className="btn primary" to="/ejercicios"><Icon name="dumbbell" size={18} /> {t('ejercicios')}</Link>
        </div>
      )}

      {pauta.items.map((it, i) => (
        <div key={it.key} className="card">
          <div className="row between nowrap">
            <h3 style={{ margin: 0 }}><span className="kicker">{String(i + 1).padStart(2, '0')}</span> {it.name}</h3>
            <div className="row nowrap no-print">
              <button className="iconbtn plain" onClick={() => move(i, -1)} aria-label="↑" disabled={i === 0}><Icon name="chevron" size={18} className="rot-up" /></button>
              <button className="iconbtn plain" onClick={() => move(i, 1)} aria-label="↓" disabled={i === pauta.items.length - 1}><Icon name="chevron" size={18} className="rot-down" /></button>
              <button className="iconbtn plain" onClick={() => setPauta({ ...pauta, items: pauta.items.filter((_, j) => j !== i) })} aria-label={t('delete')}><Icon name="trash" size={18} /></button>
            </div>
          </div>
          <div className="grid mt" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            <label className="field">{t('sets')}<input className="input" value={it.sets} onChange={(e) => upd(i, { sets: e.target.value })} /></label>
            <label className="field">{t('reps')}<input className="input" value={it.reps} onChange={(e) => upd(i, { reps: e.target.value })} /></label>
            <label className="field">{t('rest')}<input className="input" value={it.rest} onChange={(e) => upd(i, { rest: e.target.value })} /></label>
          </div>
          <label className="field mt">{t('frequency')}<input className="input" value={it.freq} onChange={(e) => upd(i, { freq: e.target.value })} /></label>
          {it.steps.length > 0 && <ol className="small muted print-only" style={{ paddingLeft: '1.2em' }}>{it.steps.map((s) => <li key={s}>{s}</li>)}</ol>}
          <label className="field mt">{t('notas')}<input className="input" value={it.notes} onChange={(e) => upd(i, { notes: e.target.value })} /></label>
        </div>
      ))}

      {pauta.items.length > 0 && (
        <>
          <label className="field card">{t('generalNotes')}<textarea className="input" value={pauta.notes} onChange={(e) => setPauta({ ...pauta, notes: e.target.value })} /></label>
          <div className="grid cols-2 no-print">
            <button className="btn primary" onClick={() => window.print()}><Icon name="print" size={18} /> {t('print')}</button>
            <button className="btn" onClick={share}><Icon name="whatsapp" size={18} /> {t('whatsapp')}</button>
            <button className="btn" onClick={save}><Icon name="check" size={18} /> {t('savePlan')}</button>
            <button className="btn danger" onClick={() => confirm(t('clearPlan') + '?') && setPauta(emptyPauta())}><Icon name="trash" size={18} /> {t('clearPlan')}</button>
          </div>
          <p className="print-only tiny">{t('disclaimer')}</p>
        </>
      )}

      {saved.length > 0 && (
        <div className="no-print">
          <div className="section-title"><h2>{t('savedPlans')}</h2></div>
          <div className="stack">
            {saved.map((s) => (
              <div key={s.id} className="card list-item">
                <div className="grow">
                  <h3>{s.patient || '—'}</h3>
                  <p>{s.date} · {s.items.length} {t('ejercicios').toLowerCase()}</p>
                </div>
                <button className="btn sm" onClick={() => setPauta(s)}>{t('load')}</button>
                <button className="iconbtn plain" onClick={() => setSaved(saved.filter((x) => x.id !== s.id))} aria-label={t('delete')}><Icon name="trash" size={18} /></button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
