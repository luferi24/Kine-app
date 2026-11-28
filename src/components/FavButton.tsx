import { Icon } from './Icon';
import { useApp } from '../lib/app';

export function FavButton({ k }: { k: string }) {
  const { isFav, toggleFav, t } = useApp();
  const on = isFav(k);
  return (
    <button className={'iconbtn' + (on ? ' on' : '')} onClick={() => toggleFav(k)} aria-pressed={on} aria-label={t('favoritos')}>
      <Icon name="star" fill={on} />
    </button>
  );
}
