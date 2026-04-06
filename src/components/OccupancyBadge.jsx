export default function OccupancyBadge({ level, pct }) {
  const cls = level === 'Low' ? 'occ-low' : level === 'Medium' ? 'occ-medium' : 'occ-high';
  const icon = level === 'Low' ? '🟢' : level === 'Medium' ? '🟡' : '🔴';
  return (
    <span className={`occ-badge ${cls}`}>
      {icon} {level}{pct !== undefined ? ` ${pct}%` : ''}
    </span>
  );
}
