import React from 'react';

export default function ProgressBar({ value, max, label, showPercent = true }) {
  const pct = Math.min(100, (value / max) * 100);
  let colorClass = 'progress-green';
  if (pct > 70) colorClass = 'progress-yellow';
  if (pct > 90) colorClass = 'progress-red';

  return (
    <div className="progress-bar-wrapper">
      {label && (
        <div className="progress-bar-header">
          <span>{label}</span>
          {showPercent && <span>{value.toLocaleString()} / {max.toLocaleString()}</span>}
        </div>
      )}
      <div className="progress-bar-track">
        <div
          className={`progress-bar-fill ${colorClass}`}
          style={{ height: `${pct}%` }}
        />
      </div>
      {showPercent && <span className="progress-bar-pct">{pct.toFixed(0)}%</span>}
    </div>
  );
}
