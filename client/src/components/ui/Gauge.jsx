import React from 'react';

export default function Gauge({ value, max, label, unit = 'GB' }) {
  const pct = Math.min(100, (value / max) * 100);
  const rotation = (pct / 100) * 180 - 90;

  return (
    <div className="gauge">
      <div className="gauge-arc">
        <div className="gauge-fill" style={{ transform: `rotate(${rotation}deg)` }} />
        <div className="gauge-center">
          <span className="gauge-value">{value.toFixed(2)}</span>
          <span className="gauge-unit">{unit}</span>
        </div>
      </div>
      {label && <span className="gauge-label">{label}</span>}
    </div>
  );
}
