import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../lib/app';
import { generateStudy, canGenerate, getGeminiKey } from '../lib/ai';
import type { RemoteItem } from '../lib/types';
import type { Key } from '../lib/i18n';
import { Icon } from './Icon';
import { Prose } from './Prose';

type Tab = 'summary' | 'points' | 'questions' | 'cases' | 'drugs';

export function aiErrorText(t: (k: Key) => string, err?: string) {
  const k = ('aiErr_' + err) as Key;
  try {
    const s = t(k);
    if (s) return s;
  } catch { /* clave inexistente */ }
  return `${t('error')}: ${err}`;
}

/** Muestra (y permite generar) el material de estudio de un archivo. */
export function AiStudy({ item }: { item: RemoteItem }) {
  const { t, p, pl } = useApp();
  const [tab, setTab] = useState<Tab>('summary');
  const ai = item.ai;
  const supported = canGenerate(item);
  const hasKey = !!getGeminiKey();
  // Si la app se cerró durante la generación, el estado queda "pending": tras 5 min se permite reintentar.
  const stale = ai?.status === 'pending' && Date.now() - new Date(ai.updatedAt).getTime() > 5 * 60 * 1000;

  if (!item.fileId) return null;

  const header = (
    <div className="row between" style={{ marginBottom: 10 }}>
      <h2 style={{ margin: 0 }}><Icon name="cards" size={18} /> {t('aiStudy')}</h2>
      {(ai?.status !== 'pending' || stale) && supported && hasKey && (
        <button className="btn sm" onClick={() => generateStudy(item.id)}>
          <Icon name="refresh" size={16} /> {ai ? t('aiRegenerate') : t('aiGenerate')}
        </button>
      )}
    </div>
  );

  if (!supported) return null;

  if (!ai || (ai.status === 'error' && !ai.data)) {
    return (
      <section className="card glow">
        {header}
        {ai?.status === 'error' && <p className="notice small">{aiErrorText(t, ai.error)}</p>}
        {!hasKey ? (
          <div className="stack">
            <p className="small muted" style={{ margin: 0 }}>{t('aiNoKey')}</p>
            <Link className="btn primary" to="/ajustes" style={{ alignSelf: 'flex-start' }}><Icon name="settings" size={18} /> {t('ajustes')}</Link>
          </div>
        ) : (
          !ai && <p className="small muted" style={{ margin: 0 }}>{t('aiGenerateHint')}</p>
        )}
      </section>
    );
  }

  if (ai.status === 'pending') {
    return (
      <section className="card glow">
        {header}
        <div className="row nowrap"><span className="spinner" /> <span className="small">{t('aiPending')}</span></div>
      </section>
    );
  }

  const d = ai.data!;
  const tabs: [Tab, string, number][] = [
    ['summary', t('summary'), 0],
    ['points', t('keyPoints'), d.keyPoints.length],
    ['questions', t('quiz'), d.questions.length],
    ['cases', t('cases'), d.cases.length],
    ['drugs', t('drugs'), d.drugs.length]
  ];

  return (
    <section className="card glow">
      <span className="corner tl" /><span className="corner br" />
      {header}
      {ai.status === 'error' && <p className="notice small">{aiErrorText(t, ai.error)}</p>}
      <div className="chips" style={{ margin: '0 -16px 10px' }}>
        {tabs.map(([id, label, n]) => (
          <button key={id} className={'chip' + (tab === id ? ' active' : '')} onClick={() => setTab(id)}>
            {label}{n ? ` · ${n}` : ''}
          </button>
        ))}
      </div>

      {tab === 'summary' && <Prose text={p(d.summary)} />}

      {tab === 'points' && (
        <ul className="prose">{d.keyPoints.map((k, i) => <li key={i}>{p(k)}</li>)}</ul>
      )}

      {tab === 'questions' && (
        <div className="stack">{d.questions.map((q, i) => <QuestionCard key={i} n={i + 1} q={q.q} opts={pl(q.options)} answer={q.answer} why={p(q.why)} />)}</div>
      )}

      {tab === 'cases' && (
        <div className="stack">
          {d.cases.map((c, i) => <CaseCard key={i} title={p(c.title)} presentation={p(c.presentation)} questions={pl(c.questions)} discussion={p(c.discussion)} />)}
        </div>
      )}

      {tab === 'drugs' && (
        d.drugs.length === 0 ? <p className="muted small">{t('noDrugs')}</p> : (
          <div className="stack">
            {d.drugs.map((x, i) => (
              <div key={i} className="card" style={{ padding: 12 }}>
                <h3 style={{ margin: '0 0 4px', color: 'var(--accent)' }}>{x.name}</h3>
                <p className="small" style={{ margin: '0 0 4px' }}><b>{t('drugGroup')}:</b> {p(x.group)}</p>
                <p className="small" style={{ margin: '0 0 4px' }}><b>{t('drugUse')}:</b> {p(x.use)}</p>
                <p className="small" style={{ margin: 0 }}><b>{t('drugKine')}:</b> {p(x.kine)}</p>
              </div>
            ))}
          </div>
        )
      )}

      <p className="tiny muted" style={{ margin: '12px 0 0' }}>{t('aiDisclaimer')}</p>
    </section>
  );
}

function QuestionCard({ n, q, opts, answer, why }: { n: number; q: { es: string; en: string }; opts: string[]; answer: number; why: string }) {
  const { p, t } = useApp();
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className="card" style={{ padding: 12 }}>
      <p style={{ fontWeight: 600, margin: '0 0 8px' }}>{n}. {p(q)}</p>
      <div className="options">
        {opts.map((o, k) => (
          <button key={k} disabled={picked != null} onClick={() => setPicked(k)}
            className={'option' + (picked != null ? (k === answer ? ' right' : k === picked ? ' wrong' : '') : '')}>
            {String.fromCharCode(65 + k)}. {o}
          </button>
        ))}
      </div>
      {picked != null && (
        <p className="small" style={{ margin: '8px 0 0' }}>
          <b style={{ color: picked === answer ? 'var(--ok)' : 'var(--danger)' }}>{picked === answer ? t('correct') : t('incorrect') + ' ' + opts[answer]}</b> {why}
        </p>
      )}
    </div>
  );
}

function CaseCard({ title, presentation, questions, discussion }: { title: string; presentation: string; questions: string[]; discussion: string }) {
  const { t } = useApp();
  const [open, setOpen] = useState(false);
  return (
    <div className="card" style={{ padding: 12 }}>
      <h3 style={{ margin: '0 0 6px' }}>{title}</h3>
      <Prose text={presentation} />
      {questions.length > 0 && <ol className="prose" style={{ paddingLeft: '1.2em' }}>{questions.map((q, i) => <li key={i}>{q}</li>)}</ol>}
      <button className="btn sm" onClick={() => setOpen((o) => !o)}>{t('showAnswer')}</button>
      {open && <div className="mt"><Prose text={discussion} /></div>}
    </div>
  );
}
