import { AREAS } from '../content/areas';
import { useApp } from '../lib/app';

export function AreaChips() {
  const { area, setArea, t, p } = useApp();
  return (
    <div className="chips" role="tablist" aria-label={t('areas')}>
      <button className={'chip' + (area === 'all' ? ' active' : '')} onClick={() => setArea('all')}>
        {t('todas')}
      </button>
      {AREAS.map((a) => (
        <button
          key={a.id}
          className={'chip' + (area === a.id ? ' active' : '')}
          style={{ ['--c' as string]: a.color }}
          onClick={() => setArea(a.id)}
        >
          <span className="dot" />
          {p(a.short)}
        </button>
      ))}
    </div>
  );
}
