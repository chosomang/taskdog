import React from 'react';

export default function ProgressBar({
  value = 0,
  max = 100,
  trackClass = 'bg-cream-200',
  fillClass = 'bg-amber-400',
  heightClass = 'h-2',
}) {
  const safeMax = max > 0 ? max : 100;
  const percent = Math.max(0, Math.min(100, (value / safeMax) * 100));

  return (
    <div className={`w-full overflow-hidden rounded-full ${trackClass} ${heightClass}`}>
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${fillClass}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
