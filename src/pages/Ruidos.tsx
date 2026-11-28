import { useCallback, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SOUNDS, soundById } from '../content/sounds';
import { useApp } from '../lib/app';
import { PageHead } from '../components/PageHead';
import { Icon } from '../components/Icon';
import { FavButton } from '../components/FavButton';
import { NoteBox } from '../components/NoteBox';
import { AudioPlayer } from '../components/AudioPlayer';
import { UploadSheet } from '../components/UploadSheet';
import { RemoteRow } from '../components/RemoteList';
import { useRemoteIndex, fetchFile } from '../lib/remote';
import { usePersistent } from '../lib/storage';
import type { LungSound, RemoteItem } from '../lib/types';

const BASE = import.meta.env.BASE_URL;
const FAMILY: Record<LungSound['family'], { es: string; en: string; c: string }> = {
  normal: { es: 'Normal', en: 'Normal', c: '#34d399' },
  cas: { es: 'Continuo (CAS)', en: 'Continuous (CAS)', c: '#22e4ff' },
  das: { es: 'Discontinuo (DAS)', en: 'Discontinuous (DAS)', c: '#f472b6' },
  mixed: { es: 'Mixto', en: 'Mixed', c: '#fbbf24' },
  other: { es: 'Otros', en: 'Other', c: '#a78bfa' }
};

function remoteSounds(items: RemoteItem[]) {
  return items.filter((i) => i.section === 'ruidos' && i.fileId);
}

export function RuidosPage() {
  const { t } = useApp();
  const [tab, setTab] = useState<'lib' | 'quiz'>('lib');
  const [up, setUp] = useState(false);
  return (
    <div>
      <PageHead title={t('ruidos')} kicker="GoKine" sub={t('headphones')} />
      <div className="tabs" role="tablist">
        <button className={tab === 'lib' ? 'active' : ''} onClick={() => setTab('lib')}>{t('library')}</button>
        <button className={tab === 'quiz' ? 'active' : ''} onClick={() => setTab('quiz')}>{t('practice')}</button>
      </div>
      {tab === 'lib' ? <SoundLibrary /> : <SoundQuiz />}
      <button className="fab no-print" onClick={() => setUp(true)} aria-label={t('uploadFile')}><Icon name="plus" size={26} /></button>
      {up && <UploadSheet section="ruidos" onClose={() => setUp(false)} />}
    </div>
  );
}

function SoundLibrary() {
  const { t, p, lang } = useApp();
  const { items } = useRemoteIndex();
  const remote = remoteSounds(items);
  const families = Object.keys(FAMILY) as LungSound['family'][];
  const others = remote.filter((r) => !SOUNDS.some((s) => s.id === r.extra?.soundType));
  return (
    <div>
      {families.map((f) => {
        const list = SOUNDS.filter((s) => s.family === f);
        if (!list.length) return null;
        return (
          <div key={f}>
            <div className="section-title"><span className="dot" style={{ ['--c' as string]: FAMILY[f].c }} /><h2>{FAMILY[f][lang]}</h2></div>
            <div className="grid auto">
              {list.map((s) => {
                const n = s.clips.length + remote.filter((r) => r.extra?.soundType === s.id).length;
                return (
                  <Link key={s.id} to={`/ruidos/${s.id}`} className="card hover list-item" style={{ ['--c' as string]: FAMILY[f].c }}>
                    <div className="ic"><Icon name="wave" /></div>
                    <div className="grow">
                      <h3>{p(s.name)}</h3>
                      <p>{p(s.pitch)}</p>
                      <p className="tiny">{n > 0 ? `${n} ${lang === 'es' ? (n > 1 ? 'grabaciones' : 'grabación') : n > 1 ? 'recordings' : 'recording'}` : '—'}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
      {others.length > 0 && (
        <>
          <div className="section-title"><h2>{t('sharedFiles')}</h2></div>
          <div className="grid auto">{others.map((r) => <RemoteRow key={r.id} it={r} />)}</div>
        </>
      )}
      <p className="tiny muted mt">{t('soundCredit')}</p>
    </div>
  );
}

export function SoundPage() {
  const { id = '' } = useParams();
  const { t, p, lang } = useApp();
  const { items } = useRemoteIndex();
  const s = soundById(id);
  if (!s) return <p className="empty">{t('noResults')}</p>;
  const shared = remoteSounds(items).filter((r) => r.extra?.soundType === s.id);
  const fam = FAMILY[s.family];
  return (
    <article className="stack">
      <PageHead back title={p(s.name)} actions={<FavButton k={`sound:${s.id}`} />} />
      <div className="row"><span className="tag" style={{ ['--c' as string]: fam.c }}>{fam[lang]}</span></div>
      <div className="card glow">
        <span className="corner tl" /><span className="corner br" />
        <h3><Icon name="headphones" size={18} /> {t('recording')}</h3>
        {s.clips.length === 0 && shared.length === 0 && <p className="muted small">{t('noAudio')}</p>}
        <div className="stack">
          {s.clips.map((c, i) => (
            <div key={c.src}>
              <div className="tiny muted" style={{ marginBottom: 6 }}>#{i + 1} · {p(c.note)}</div>
              <AudioPlayer src={BASE + c.src} events={c.events} color={fam.c} />
            </div>
          ))}
          {shared.map((r) => (
            <div key={r.id}>
              <div className="tiny muted" style={{ marginBottom: 6 }}>{r.title} · {r.author || '—'}</div>
              <AudioPlayer load={() => fetchFile(r)} loadKey={r.fileId} color={fam.c} />
              {r.source && <div className="tiny muted">{t('source')}: {r.source}</div>}
            </div>
          ))}
        </div>
        {s.clips.length > 0 && <p className="tiny muted" style={{ marginTop: 10, marginBottom: 0 }}>{t('showEvents')} ▮ · {t('soundCredit')}</p>}
      </div>
      <div className="grid cols-2">
        <div className="card"><div className="kicker">{t('phase')}</div><p className="small" style={{ margin: 0 }}>{p(s.phase)}</p></div>
        <div className="card"><div className="kicker">{t('pitch')}</div><p className="small" style={{ margin: 0 }}>{p(s.pitch)}</p></div>
      </div>
      <div className="card"><h3>{t('description')}</h3><p>{p(s.description)}</p></div>
      <div className="card"><h3>{t('mechanism')}</h3><p>{p(s.mechanism)}</p></div>
      <div className="card"><h3>{t('clinical')}</h3><p>{p(s.clinical)}</p></div>
      <div className="card glow"><h3 style={{ color: 'var(--accent)' }}>{t('tip')}</h3><p style={{ margin: 0 }}>{p(s.tip)}</p></div>
      <div className="card">
        <h3>{t('references')}</h3>
        <ol className="refs">
          <li>Pasterkamp H, et al. Towards the standardisation of lung sound nomenclature. Eur Respir J. 2016;47(3):724-732.</li>
          <li>Bohadana A, Izbicki G, Kraman SS. Fundamentals of lung auscultation. N Engl J Med. 2014;370(8):744-751.</li>
          <li>Zhang Q, et al. SPRSound: Open-Source SJTU Paediatric Respiratory Sound Database. IEEE Trans Biomed Circuits Syst. 2022. github.com/SJTU-YONGFU-RESEARCH-GRP/SPRSound (CC BY 4.0).</li>
        </ol>
      </div>
      <NoteBox k={`sound:${s.id}`} title={p(s.name)} link={`/ruidos/${s.id}`} />
    </article>
  );
}

interface Stats { answered: number; correct: number; best: number; per: Record<string, [number, number]> }

function SoundQuiz() {
  const { t, p } = useApp();
  const { items } = useRemoteIndex();
  const [stats, setStats] = usePersistent<Stats>('soundStats', { answered: 0, correct: 0, best: 0, per: {} });
  const [streak, setStreak] = useState(0);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);

  // Grupo de audios: base + compartidos con tipo conocido
  const pool = useMemo(() => {
    const base = SOUNDS.flatMap((s) => s.clips.map((c) => ({ soundId: s.id, src: BASE + c.src, remote: undefined as RemoteItem | undefined })));
    const rem = remoteSounds(items)
      .filter((r) => SOUNDS.some((s) => s.id === r.extra?.soundType))
      .map((r) => ({ soundId: String(r.extra!.soundType), src: undefined as string | undefined, remote: r }));
    return [...base, ...rem];
  }, [items]);

  const q = useMemo(() => {
    if (!pool.length) return null;
    const item = pool[Math.floor(Math.random() * pool.length)];
    const candidates = Array.from(new Set(pool.map((x) => x.soundId))).filter((x) => x !== item.soundId);
    const opts = [item.soundId, ...candidates.sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
    return { item, opts };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, pool.length]);

  const load = useCallback(() => fetchFile(q!.item.remote!), [q]);

  if (!q) return <p className="empty">{t('noResults')}</p>;

  const answer = (id: string) => {
    if (picked) return;
    setPicked(id);
    const ok = id === q.item.soundId;
    const ns = ok ? streak + 1 : 0;
    setStreak(ns);
    setStats((s) => {
      const per = { ...s.per };
      const cur = per[q.item.soundId] ?? [0, 0];
      per[q.item.soundId] = [cur[0] + (ok ? 1 : 0), cur[1] + 1];
      return { answered: s.answered + 1, correct: s.correct + (ok ? 1 : 0), best: Math.max(s.best, ns), per };
    });
  };
  const next = () => {
    setPicked(null);
    setRound((r) => r + 1);
  };
  const pct = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : 0;

  return (
    <div className="stack">
      <div className="card grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', padding: 6 }}>
        <div className="stat"><b>{streak}</b><span>{t('streak')}</span></div>
        <div className="stat"><b>{stats.best}</b><span>{t('best')}</span></div>
        <div className="stat"><b>{pct}%</b><span>{t('score')} ({stats.answered})</span></div>
      </div>
      <div className="card glow">
        <span className="corner tl" /><span className="corner br" />
        <div className="kicker" style={{ marginBottom: 10 }}>{t('whichSound')}</div>
        {q.item.src ? <AudioPlayer key={round} src={q.item.src} showEvents={false} /> : <AudioPlayer key={round} load={load} showEvents={false} />}
      </div>
      <div className="options">
        {q.opts.map((id) => {
          const s = soundById(id)!;
          const cls = picked ? (id === q.item.soundId ? ' right' : id === picked ? ' wrong' : '') : '';
          return (
            <button key={id} className={'option' + cls} onClick={() => answer(id)} disabled={!!picked}>
              {p(s.name)}
            </button>
          );
        })}
      </div>
      {picked && (
        <div className="card">
          <p style={{ fontWeight: 600, color: picked === q.item.soundId ? 'var(--ok)' : 'var(--danger)' }}>
            {picked === q.item.soundId ? t('correct') : `${t('incorrect')} ${p(soundById(q.item.soundId)!.name)}`}
          </p>
          <p className="small muted">{p(soundById(q.item.soundId)!.tip)}</p>
          <div className="row">
            <button className="btn primary" onClick={next}>{t('next')} <Icon name="chevron" size={18} /></button>
            <Link className="btn" to={`/ruidos/${q.item.soundId}`}>{t('library')}</Link>
          </div>
        </div>
      )}
    </div>
  );
}
