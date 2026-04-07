import { Circle } from '@phosphor-icons/react';

export default function OccupancyBadge({ level, pct }) {
  const cls = level === 'Low' ? 'occ-low' : level === 'Medium' ? 'occ-medium' : 'occ-high';
  const icon = <Circle weight="fill" size={10} />;
  return (
    <span className={`occ-badge ${cls}`}>
      {icon} {level}{pct !== undefined ? ` ${pct}%` : ''}
    </span>
  );
}
