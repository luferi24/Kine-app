import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EXERCISES, exerciseById } from '../content/exercises';
import { areaById } from '../content/areas';
import { useApp } from '../lib/app';
import { AreaChips } from '../components/AreaChips';
import { PageHead } from '../components/PageHead';
import { Icon } from '../components/Icon';
import { FavButton } from '../components/FavButton';
import { NoteBox } from '../components/NoteBox';
import { UploadSheet } from '../components/UploadSheet';
import { RemoteMedia } from '../components/RemoteMedia';
import { AreaTag } from '../components/AreaTag';
import { RemoteList } from '../components/RemoteList';
import { useRemoteIndex } from '../lib/remote';
import { usePauta } from '../lib/pauta';
import type { Exercise, RemoteItem } from '../lib/types';

interface RemoteEx {
  objective?: string; indications?: string[]; contraindications?: string[]; steps?: string[];
  sets?: string; reps?: string; rest?: string; freq?: string; level?: number;
}

export function remoteToExercise(it: RemoteItem): Exercise {
  const e = (it.extra?.exercise ?? {}) as RemoteEx;
  const L = (s = '') => ({ es: s, en: s });
  const LL = (a: string[] = []) => ({ es: a, en: a });
  return {
    id: 'r:' + it.id, area: it.area, name: L(it.title), objective: L(e.objective), indications: LL(e.indications),
    contraindications: LL(e.contraindications), steps: LL(e.steps),
    dosage: { sets: e.sets || '—', reps: e.reps || '—', rest: e.rest || '—', freq: e.freq ? L(e.freq) : undefined },
    level: (e.level === 2 || e.level === 3 ? e.level : 1) as 1 | 2 | 3, remoteFileId: it.fileId, author: it.author,
    refs: it.source ? [it.source] : []
  };
}

function useAllExercises() {
  const { items } = useRemoteIndex();
  return useMemo(() => [...EXERCISES, ...items.filter((i) => i.section === 'ejercicios' && !i.extra?.linkTo).map(remoteToExercise)], [items]);
}

export function EjerciciosList() {
  const { t, area } = useApp();
  const [up, setUp] = useState(false);
  const [pauta] = usePauta();
  const list = EXERCISES.filter((x) => area === 'all' || x.area === area);
  return (
    <div>
      <PageHead
        title={t('ejercicios')}
        kicker="GoKine"
        actions={
          <Link to="/pauta" className="btn sm">
            <Icon name="print" size={16} /> {t('pauta')} {pauta.items.length > 0 && <span className="tag">{pauta.items.length}</span>}
          </Link>
        }
      />
      <AreaChips />
      <div className="section-title"><Icon name="dumbbell" size={18} /><h2>{t('baseContent')}</h2></div>
      <div className="grid auto">
        {list.map((x) => <ExerciseCard key={x.id} ex={x} />)}
      </div>
      {list.length === 0 && <p className="empty">{t('noResults')}</p>}
      <RemoteList section="ejercicios" onUpload={() => setUp(true)} />
      <button className="fab no-print" onClick={() => setUp(true)} aria-label={t('newExercise')}><Icon name="plus" size={26} /></button>
      {up && <UploadSheet section="ejercicios" onClose={() => setUp(false)} />}
    </div>
  );
}

function ExerciseCard({ ex }: { ex: Exercise }) {
  const { p, t } = useApp();
  const a = areaById(ex.area);
  return (
    <Link to={`/ejercicios/${ex.id}`} className="card hover list-item" style={{ ['--c' as string]: a.color }}>
      <div className="ic"><Icon name="dumbbell" /></div>
      <div className="grow">
        <h3>{p(ex.name)}</h3>
        <p>{p(ex.objective)}</p>
        <p className="tiny">{p(a.short)} · {t(`level${ex.level}` as 'level1')} · {p(ex.dosage.sets)}×{p(ex.dosage.reps)}</p>
      </div>
    </Link>
  );
}

export function ExercisePage() {
  const { id = '' } = useParams();
  const { t, p, pl, toast } = useApp();
  const all = useAllExercises();
  const { items } = useRemoteIndex();
  const [pauta, setPauta] = usePauta();
  const [up, setUp] = useState(false);
  const ex = exerciseById(id) ?? all.find((e) => e.id === id);
  if (!ex) return <p className="empty">{t('noResults')}</p>;
  const remote = id.startsWith('r:') ? items.find((i) => 'r:' + i.id === id) : undefined;
  const linked = items.filter((i) => i.section === 'ejercicios' && i.extra?.linkTo === ex.id);
  const key = `ex:${ex.id}`;
  const inPlan = pauta.items.some((i) => i.key === key);
  const add = () => {
    if (inPlan) return;
    setPauta((pa) => ({
      ...pa,
      items: [
        ...pa.items,
        { key, name: p(ex.name), sets: p(ex.dosage.sets), reps: p(ex.dosage.reps), rest: p(ex.dosage.rest), freq: p(ex.dosage.freq), notes: '', steps: pl(ex.steps) }
      ]
    }));
    toast(t('inPlan') + ' ✓');
  };
  const List = ({ items: arr }: { items: string[] }) => (arr.length ? <ul className="prose">{arr.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="muted">—</p>);
  return (
    <article className="stack">
      <PageHead back title={p(ex.name)} sub={p(ex.objective)} actions={<FavButton k={key} />} />
      <div className="row">
        <AreaTag id={ex.area} />
        <span className="tag" style={{ ['--c' as string]: '#a78bfa' }}>{t('level')}: {t(`level${ex.level}` as 'level1')}</span>
        {ex.author && <span className="tag" style={{ ['--c' as string]: '#94a3b8' }}>{ex.author}</span>}
      </div>
      {remote && (remote.fileId || remote.link) && <div className="card"><RemoteMedia item={remote} /></div>}
      {linked.map((l) => (
        <div key={l.id} className="card">
          <RemoteMedia item={l} />
          <p className="tiny muted" style={{ margin: '8px 0 0' }}>{[l.author, l.source].filter(Boolean).join(' · ')} · <Link to={`/biblioteca/${l.id}`}>{t('open')}</Link></p>
        </div>
      ))}
      {!remote && (
        <button className="media-ph no-print" onClick={() => setUp(true)} style={{ cursor: 'pointer', width: '100%' }}>
          <div style={{ textAlign: 'center' }}><Icon name="upload" size={24} /><div className="tiny">{t('mediaHint')}</div></div>
        </button>
      )}
      {up && <UploadSheet section="ejercicios" linkTo={{ id: ex.id, title: p(ex.name), area: ex.area }} onClose={() => setUp(false)} />}
      <div className="card">
        <h3>{t('dosage')}</h3>
        <div className="dose">
          <div><b>{p(ex.dosage.sets)}</b><span>{t('sets')}</span></div>
          <div><b>{p(ex.dosage.reps)}</b><span>{t('reps')}</span></div>
          <div><b>{p(ex.dosage.rest)}</b><span>{t('rest')}</span></div>
        </div>
        {ex.dosage.freq && <p className="small mt" style={{ marginBottom: 0 }}><b>{t('frequency')}:</b> {p(ex.dosage.freq)}</p>}
      </div>
      <div className="card"><h3>{t('execution')}</h3><ol className="prose" style={{ paddingLeft: '1.2em' }}>{pl(ex.steps).map((s) => <li key={s}>{s}</li>)}</ol></div>
      <div className="grid auto">
        <div className="card"><h3 style={{ color: 'var(--ok)' }}>{t('indications')}</h3><List items={pl(ex.indications)} /></div>
        <div className="card"><h3 style={{ color: 'var(--danger)' }}>{t('contraindications')}</h3><List items={pl(ex.contraindications)} /></div>
      </div>
      {ex.refs && ex.refs.length > 0 && <div className="card"><h3>{t('source')}</h3><p className="small muted">{ex.refs.join(' · ')}</p></div>}
      <button className={'btn block ' + (inPlan ? '' : 'primary')} onClick={add} disabled={inPlan}>
        <Icon name={inPlan ? 'check' : 'plus'} size={18} /> {inPlan ? t('inPlan') : t('addToPlan')}
      </button>
      <NoteBox k={key} title={p(ex.name)} link={`/ejercicios/${ex.id}`} />
    </article>
  );
}
