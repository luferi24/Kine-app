import { useState } from 'react';
import { Sheet } from './Sheet';
import { Icon } from './Icon';
import { useApp } from '../lib/app';
import { AREAS } from '../content/areas';
import { SOUNDS } from '../content/sounds';
import { uploadItem, MAX_UPLOAD_BYTES } from '../lib/remote';
import { generateStudy, canGenerate, getGeminiKey } from '../lib/ai';
import type { AreaId, Section } from '../lib/types';
import { Link } from 'react-router-dom';
import { usePersistent } from '../lib/storage';

const ACCEPT: Record<Section, string> = {
  materia: '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,image/*,video/*,audio/*',
  ejercicios: 'video/*,image/*,.gif',
  modelos: '.glb,.gltf',
  ruidos: 'audio/*,.mp3,.wav,.m4a,.ogg'
};

export function UploadSheet({ section: initial, onClose, linkTo }: { section?: Section; onClose: () => void; linkTo?: { id: string; title: string; area: AreaId } }) {
  const { t, p, area, lang, toast } = useApp();
  const [section, setSection] = useState<Section>(initial ?? 'materia');
  const [ar, setAr] = useState<AreaId>(linkTo?.area ?? (area === 'all' ? (section === 'ruidos' ? 'cardio' : 'msk') : area));
  const [title, setTitle] = useState(linkTo?.title ?? '');
  const [description, setDescription] = useState('');
  const [source, setSource] = useState('');
  const [link, setLink] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [soundType, setSoundType] = useState(SOUNDS[0].id);
  const [partsText, setPartsText] = useState('');
  const [ex, setEx] = useState({ objective: '', indications: '', contraindications: '', steps: '', sets: '', reps: '', rest: '', freq: '', level: '1' });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const hasKey = !!getGeminiKey();
  const [useAi, setUseAi] = usePersistent<boolean>('aiOnUpload', true);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    if (file && file.size > MAX_UPLOAD_BYTES) return setErr(t('fileTooBig'));
    if ((section !== 'ejercicios' || linkTo) && !file && !link.trim()) return setErr(t('needFileOrLink'));
    const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean);
    const extra: Record<string, unknown> = {};
    if (section === 'ruidos') extra.soundType = soundType;
    if (section === 'modelos' && partsText.trim()) extra.partsText = partsText;
    if (linkTo) extra.linkTo = linkTo.id;
    else if (section === 'ejercicios') {
      extra.exercise = {
        lang,
        objective: ex.objective,
        indications: lines(ex.indications),
        contraindications: lines(ex.contraindications),
        steps: lines(ex.steps),
        sets: ex.sets,
        reps: ex.reps,
        rest: ex.rest,
        freq: ex.freq,
        level: Number(ex.level)
      };
    }
    setBusy(true);
    try {
      const item = await uploadItem({ section, area: ar, title: title.trim(), description, source, link: link.trim(), extra }, file);
      if (section === 'materia' && useAi && hasKey && canGenerate(item)) {
        toast(t('aiStarted'));
        generateStudy(item.id).then(() => toast(t('aiDoneToast')));
      } else toast(t('uploaded'));
      onClose();
    } catch (e2) {
      const m = String((e2 as Error).message);
      setErr(m === 'bad_code' ? `${t('uploadCode')} ✗` : m === 'too_big' ? t('fileTooBig') : `${t('error')}: ${m}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Sheet title={t('uploadFile')} onClose={onClose}>
      <form className="stack" onSubmit={submit}>
        {!linkTo && <div className="grid cols-2">
          <label className="field">
            {t('section')}
            <select className="input" value={section} onChange={(e) => setSection(e.target.value as Section)}>
              <option value="materia">{t('materia')}</option>
              <option value="ejercicios">{t('ejercicios')}</option>
              <option value="modelos">{t('modelos')}</option>
              <option value="ruidos">{t('ruidosShort')}</option>
            </select>
          </label>
          <label className="field">
            {t('area')}
            <select className="input" value={ar} onChange={(e) => setAr(e.target.value as AreaId)}>
              {AREAS.map((a) => (
                <option key={a.id} value={a.id}>{p(a.name)}</option>
              ))}
            </select>
          </label>
        </div>}
        <label className="field">
          {t('title')} *
          <input className="input" required maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>

        {section === 'ruidos' && (
          <label className="field">
            {t('soundType')}
            <select className="input" value={soundType} onChange={(e) => setSoundType(e.target.value)}>
              {SOUNDS.map((s) => (
                <option key={s.id} value={s.id}>{p(s.name)}</option>
              ))}
              <option value="otro">{lang === 'es' ? 'Otro' : 'Other'}</option>
            </select>
          </label>
        )}

        {section === 'ejercicios' && !linkTo && (
          <>
            <label className="field">{t('objective')}<input className="input" value={ex.objective} onChange={(e) => setEx({ ...ex, objective: e.target.value })} /></label>
            <label className="field">{t('indications')} ({t('onePerLine')})<textarea className="input" value={ex.indications} onChange={(e) => setEx({ ...ex, indications: e.target.value })} /></label>
            <label className="field">{t('contraindications')} ({t('onePerLine')})<textarea className="input" value={ex.contraindications} onChange={(e) => setEx({ ...ex, contraindications: e.target.value })} /></label>
            <label className="field">{t('execution')} ({t('onePerLine')})<textarea className="input" value={ex.steps} onChange={(e) => setEx({ ...ex, steps: e.target.value })} /></label>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <label className="field">{t('sets')}<input className="input" value={ex.sets} onChange={(e) => setEx({ ...ex, sets: e.target.value })} /></label>
              <label className="field">{t('reps')}<input className="input" value={ex.reps} onChange={(e) => setEx({ ...ex, reps: e.target.value })} /></label>
              <label className="field">{t('rest')}<input className="input" value={ex.rest} onChange={(e) => setEx({ ...ex, rest: e.target.value })} /></label>
            </div>
            <div className="grid cols-2">
              <label className="field">{t('frequency')}<input className="input" value={ex.freq} onChange={(e) => setEx({ ...ex, freq: e.target.value })} /></label>
              <label className="field">{t('level')}
                <select className="input" value={ex.level} onChange={(e) => setEx({ ...ex, level: e.target.value })}>
                  <option value="1">{t('level1')}</option><option value="2">{t('level2')}</option><option value="3">{t('level3')}</option>
                </select>
              </label>
            </div>
          </>
        )}

        {section !== 'ejercicios' && (
          <label className="field">
            {t('description')} ({t('optional')})
            <textarea className="input" value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
        )}

        <label className="field">
          {section === 'ejercicios' ? t('mediaHint') : t('file')}
          <input className="input" type="file" accept={ACCEPT[section]} onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        </label>
        {section !== 'modelos' && (
          <label className="field">
            {t('orLink')} ({t('optional')})
            <input className="input" type="url" placeholder="https://youtube.com/…" value={link} onChange={(e) => setLink(e.target.value)} />
          </label>
        )}
        {section === 'modelos' && (
          <label className="field">
            {t('partsHint')}
            <textarea className="input" placeholder={'Femur: Hueso del muslo…\nTibia: …'} value={partsText} onChange={(e) => setPartsText(e.target.value)} />
          </label>
        )}
        <label className="field">
          {t('source')} ({t('optional')})
          <input className="input" placeholder="Autor, año, revista / libro / URL" value={source} onChange={(e) => setSource(e.target.value)} />
        </label>

        {section === 'materia' && (
          <div className="card" style={{ padding: 12 }}>
            <label className="row nowrap" style={{ alignItems: 'flex-start', gap: 10 }}>
              <input type="checkbox" checked={useAi && hasKey} disabled={!hasKey} onChange={(e) => setUseAi(e.target.checked)} style={{ marginTop: 4 }} />
              <span>
                <b className="small">{t('aiGenerate')}</b>
                <span className="tiny muted" style={{ display: 'block' }}>{hasKey ? t('aiGenerateHint') : t('aiNoKey')}</span>
              </span>
            </label>
            {!hasKey && <Link to="/ajustes" className="btn sm mt" onClick={onClose}><Icon name="settings" size={16} /> {t('ajustes')}</Link>}
          </div>
        )}
        <p className="notice tiny">{t('privacyWarn')}</p>
        {err && <p style={{ color: 'var(--danger)' }}>{err}</p>}
        <button className="btn primary block" disabled={busy || !title.trim()}>
          <Icon name="upload" size={18} /> {busy ? t('uploading') : t('upload')}
        </button>
      </form>
    </Sheet>
  );
}
