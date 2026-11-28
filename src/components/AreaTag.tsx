import { areaById } from '../content/areas';
import { useApp } from '../lib/app';
import type { AreaId } from '../lib/types';

export function AreaTag({ id }: { id: AreaId }) {
  const { p } = useApp();
  const a = areaById(id);
  return (
    <span className="tag" style={{ ['--c' as string]: a.color }}>
      {p(a.short)}
    </span>
  );
}
