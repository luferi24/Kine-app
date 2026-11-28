import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from './Icon';
import { useApp } from '../lib/app';

export function PageHead({ title, kicker, sub, back, actions }: { title: string; kicker?: string; sub?: string; back?: boolean; actions?: ReactNode }) {
  const nav = useNavigate();
  const { t } = useApp();
  return (
    <div className="page-head">
      {back && (
        <button className="iconbtn no-print" onClick={() => (history.length > 1 ? nav(-1) : nav('/'))} aria-label={t('back')}>
          <Icon name="back" />
        </button>
      )}
      <div className="grow">
        {kicker && <div className="kicker">{kicker}</div>}
        <h1>{title}</h1>
        {sub && <p className="muted small">{sub}</p>}
      </div>
      {actions && <div className="row nowrap no-print">{actions}</div>}
    </div>
  );
}
