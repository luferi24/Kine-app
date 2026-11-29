import { useMemo, useState } from 'react';
import { FLASHCARDS, QUIZ } from '../content/study';
import { AREAS } from '../content/areas';
import { useApp } from '../lib/app';
import { usePersistent } from '../lib/storage';
import { PageHead } from '../components/PageHead';
import { AreaChips } from '../components/AreaChips';
import { Icon } from '../components/Icon';
import { Sheet } from '../components/Sheet';
import { AreaTag } from '../components/AreaTag';
import type { AreaId, Flashcard, QuizQ } from '../lib/types';
import { useRemoteIndex } from '../lib/remote';

const DAY = 86400000;
const INTERVALS = [0, 1, 3, 7, 14, 30];

export function EstudioPage() {
  const { t } = useApp();
  const [tab, setTab] = useState<'cards' | 'quiz'>('cards');
  return (
    <div>
      <PageHead title={t('estudio')} kicker="GoKine" />
      <AreaChips />
      <div className="tabs">
        <button className={tab === 'cards' ? 'active' : ''} onClick={() => setTab('cards')}>{t('flashcards')}</button>
        <button className={tab === 'quiz' ? 'active' : ''} onClick={() => setTab('quiz')}>{t('quiz')}</button>
      </div>
      {tab === 'cards' ? <Flashcards /> : <Quiz />}
    </div>
  );
}

function AreaSelect({ value, onChange }: { value: AreaId; onChange: (a: AreaId) => void }) {
  const { t, p } = useApp();
  return (
    <label className="field">
      {t('area')}
      <select className="input" value={value} onChange={(e) => onChange(e.target.value as AreaId)}>
        {AREAS.map((a) => <option key={a.id} value={a.id}>{p(a.name)}</option>)}
      </select>
    </label>
  );
}

function Flashcards() {
  const { t, p, area } = useApp();
  const [custom, setCustom] = usePersistent<Flashcard[]>('customCards', []);
  const [prog, setProg] = usePersistent<Record<string, { box: number; due: number }>>('cardProgress', {});
  const [flipped, setFlipped] = useState(false);
  const [adding, setAdding] = useState(false);
  const [showMine, setShowMine] = useState(false);
  const [requeue, setRequeue] = useState<string[]>([]);

  const deck = useMemo(() => [...FLASHCARDS, ...custom].filter((c) => area === 'all' || c.area === area), [custom, area]);
  const now = Date.now();
  const due = deck.filter((c) => (prog[c.id]?.due ?? 0) <= now && !requeue.includes(c.id));
  const queue = [...due, ...deck.filter((c) => requeue.includes(c.id))];
  const card = queue[0];

  const grade = (ok: boolean) => {
    if (!card) return;
    const box = ok ? Math.min((prog[card.id]?.box ?? 0) + 1, INTERVALS.length - 1) : 0;
    setProg({ ...prog, [card.id]: { box, due: ok ? Date.now() + INTERVALS[box] * DAY : 0 } });
    setRequeue((r) => (ok ? r.filter((x) => x !== card.id) : [...r.filter((x) => x !== card.id), card.id]));
    setFlipped(false);
  };

  return (
    <div className="stack">
      <div className="row between">
        <span className="small muted">{queue.length} {t('cardsDue')} · {deck.length} total</span>
        <div className="row">
          <button className="btn sm" onClick={() => setShowMine((s) => !s)}>{t('myCards')} ({custom.length})</button>
          <button className="btn sm primary" onClick={() => setAdding(true)}><Icon name="plus" size={16} /> {t('newCard')}</button>
        </div>
      </div>

      {card ? (
        <>
          <div className={'flash' + (flipped ? ' flipped' : '')} onClick={() => setFlipped((f) => !f)} role="button" aria-label={t('flip')}>
            <div className="inner">
              <div className="card glow face">
                <span className="corner tl" /><span className="corner br" />
                <AreaTag id={card.area} />
                <p style={{ marginTop: 14 }}>{p(card.front)}</p>
                <span className="tiny muted" style={{ position: 'absolute', bottom: 12 }}>{t('flip')}</span>
              </div>
              <div className="card face back" style={{ borderColor: 'var(--accent-2)' }}>
                <p>{p(card.back)}</p>
              </div>
            </div>
          </div>
          <div className="grid cols-2">
            <button className="btn danger" onClick={() => grade(false)}><Icon name="refresh" size={18} /> {t('again')}</button>
            <button className="btn primary" onClick={() => grade(true)}><Icon name="check" size={18} /> {t('good')}</button>
          </div>
        </>
      ) : (
        <div className="card empty">
          <Icon name="check" size={32} />
          <p>{t('done')}</p>
          <button className="btn" onClick={() => { setProg(Object.fromEntries(Object.entries(prog).filter(([k]) => !deck.some((c) => c.id === k)))); setRequeue([]); }}>
            <Icon name="refresh" size={18} /> {t('restart')}
          </button>
        </div>
      )}

      {showMine && (
        <div className="stack">
          {custom.length === 0 && <p className="muted small">—</p>}
          {custom.map((c) => (
            <div key={c.id} className="card list-item">
              <div className="grow"><h3>{p(c.front)}</h3><p>{p(c.back)}</p></div>
              <button className="iconbtn plain" onClick={() => setCustom(custom.filter((x) => x.id !== c.id))} aria-label={t('delete')}><Icon name="trash" size={18} /></button>
            </div>
          ))}
        </div>
      )}
      {adding && <NewCard onClose={() => setAdding(false)} onSave={(c) => setCustom([c, ...custom])} />}
    </div>
  );
}

function NewCard({ onClose, onSave }: { onClose: () => void; onSave: (c: Flashcard) => void }) {
  const { t, area } = useApp();
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [ar, setAr] = useState<AreaId>(area === 'all' ? 'cardio' : area);
  return (
    <Sheet title={t('newCard')} onClose={onClose}>
      <form className="stack" onSubmit={(e) => { e.preventDefault(); onSave({ id: 'c' + Date.now(), area: ar, front: { es: front, en: front }, back: { es: back, en: back }, custom: true }); onClose(); }}>
        <AreaSelect value={ar} onChange={setAr} />
        <label className="field">{t('front')}<textarea className="input" required value={front} onChange={(e) => setFront(e.target.value)} /></label>
        <label className="field">{t('backSide')}<textarea className="input" required value={back} onChange={(e) => setBack(e.target.value)} /></label>
        <button className="btn primary block">{t('save')}</button>
      </form>
    </Sheet>
  );
}

function Quiz() {
  const { t, p, pl, area } = useApp();
  const [custom, setCustom] = usePersistent<QuizQ[]>('customQuiz', []);
  const [history, setHistory] = usePersistent<{ date: string; score: number; total: number; area: string }[]>('quizStats', []);
  const [run, setRun] = useState<QuizQ[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [adding, setAdding] = useState(false);
  const [showMine, setShowMine] = useState(false);

  const { items } = useRemoteIndex();
  const [withAi, setWithAi] = usePersistent<boolean>('aiInQuiz', true);
  const aiQs = useMemo<QuizQ[]>(
    () =>
      items.flatMap((it) =>
        it.ai?.status === 'done' && it.ai.data
          ? it.ai.data.questions.map((q, i) => ({ id: `ai:${it.id}:${i}`, area: it.area, q: q.q, options: q.options, answer: q.answer, why: q.why }))
          : []
      ),
    [items]
  );
  const bank = useMemo(() => [...QUIZ, ...custom, ...(withAi ? aiQs : [])].filter((q) => area === 'all' || q.area === area), [custom, area, aiQs, withAi]);

  const start = () => {
    setRun([...bank].sort(() => Math.random() - 0.5).slice(0, 10));
    setI(0);
    setPicked(null);
    setScore(0);
  };

  if (run && i < run.length) {
    const q = run[i];
    const opts = pl(q.options);
    return (
      <div className="stack">
        <div className="row between small muted"><span>{t('question')} {i + 1}/{run.length}</span><span>{t('score')}: {score}</span></div>
        <div className="card glow">
          <span className="corner tl" /><span className="corner br" />
          <AreaTag id={q.area} />
          <p style={{ fontWeight: 600, fontSize: '1.05rem', marginTop: 10 }}>{p(q.q)}</p>
        </div>
        <div className="options">
          {opts.map((o, k) => (
            <button
              key={k}
              className={'option' + (picked != null ? (k === q.answer ? ' right' : k === picked ? ' wrong' : '') : '')}
              disabled={picked != null}
              onClick={() => { setPicked(k); if (k === q.answer) setScore((s) => s + 1); }}
            >
              {String.fromCharCode(65 + k)}. {o}
            </button>
          ))}
        </div>
        {picked != null && (
          <div className="card">
            <p style={{ fontWeight: 600, color: picked === q.answer ? 'var(--ok)' : 'var(--danger)' }}>{picked === q.answer ? t('correct') : t('incorrect') + ' ' + opts[q.answer]}</p>
            {p(q.why) && <p className="small muted">{p(q.why)}</p>}
            <button
              className="btn primary"
              onClick={() => {
                if (i + 1 >= run.length) setHistory([{ date: new Date().toISOString(), score, total: run.length, area }, ...history].slice(0, 30));
                setI(i + 1);
                setPicked(null);
              }}
            >
              {t('next')} <Icon name="chevron" size={18} />
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="stack">
      {run && (
        <div className="card glow empty">
          <div className="kicker">{t('result')}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', color: 'var(--accent)' }}>{score}/{run.length}</div>
        </div>
      )}
      <button className="btn primary block" onClick={start} disabled={bank.length === 0}>
        <Icon name="quiz" size={18} /> {t('startQuiz')} ({Math.min(10, bank.length)} {t('questions')})
      </button>
      {aiQs.length > 0 && (
        <label className="row small"><input type="checkbox" checked={withAi} onChange={(e) => setWithAi(e.target.checked)} /> {t('aiFromFiles')} ({aiQs.length})</label>
      )}
      <div className="row">
        <button className="btn sm" onClick={() => setShowMine((s) => !s)}>{t('myCards').replace(/tarjetas|cards/i, t('questions'))} ({custom.length})</button>
        <button className="btn sm" onClick={() => setAdding(true)}><Icon name="plus" size={16} /> {t('newQuestion')}</button>
      </div>
      {showMine && custom.map((q) => (
        <div key={q.id} className="card list-item">
          <div className="grow"><h3>{p(q.q)}</h3><p>{pl(q.options)[q.answer]}</p></div>
          <button className="iconbtn plain" onClick={() => setCustom(custom.filter((x) => x.id !== q.id))} aria-label={t('delete')}><Icon name="trash" size={18} /></button>
        </div>
      ))}
      {history.length > 0 && (
        <div className="card">
          <h3>{t('result')}</h3>
          {history.slice(0, 5).map((h) => (
            <div key={h.date} className="row between small"><span className="muted">{new Date(h.date).toLocaleString()}</span><b>{h.score}/{h.total}</b></div>
          ))}
        </div>
      )}
      {adding && <NewQuestion onClose={() => setAdding(false)} onSave={(q) => setCustom([q, ...custom])} />}
    </div>
  );
}

function NewQuestion({ onClose, onSave }: { onClose: () => void; onSave: (q: QuizQ) => void }) {
  const { t, area } = useApp();
  const [ar, setAr] = useState<AreaId>(area === 'all' ? 'cardio' : area);
  const [q, setQ] = useState('');
  const [opts, setOpts] = useState(['', '', '', '']);
  const [ans, setAns] = useState(0);
  const [why, setWhy] = useState('');
  return (
    <Sheet title={t('newQuestion')} onClose={onClose}>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          const o = opts.map((x) => x.trim()).filter(Boolean);
          if (o.length < 2) return;
          onSave({ id: 'q' + Date.now(), area: ar, q: { es: q, en: q }, options: { es: o, en: o }, answer: Math.min(ans, o.length - 1), why: { es: why, en: why }, custom: true });
          onClose();
        }}
      >
        <AreaSelect value={ar} onChange={setAr} />
        <label className="field">{t('question')}<textarea className="input" required value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <div className="field">
          {t('options')} · {t('correctOption')}
          {opts.map((o, k) => (
            <div key={k} className="row nowrap">
              <input type="radio" name="ans" checked={ans === k} onChange={() => setAns(k)} aria-label={t('correctOption')} />
              <input className="input" value={o} placeholder={String.fromCharCode(65 + k)} required={k < 2} onChange={(e) => setOpts(opts.map((x, j) => (j === k ? e.target.value : x)))} />
            </div>
          ))}
        </div>
        <label className="field">{t('explanation')} ({t('optional')})<textarea className="input" value={why} onChange={(e) => setWhy(e.target.value)} /></label>
        <button className="btn primary block">{t('save')}</button>
      </form>
    </Sheet>
  );
}
