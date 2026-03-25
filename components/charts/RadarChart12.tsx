"use client";

import * as React from "react";

function clamp01(n: number) {
  if (!Number.isFinite(n)) return 0;
  return Math.min(1, Math.max(0, n));
}

export function RadarChart12({
  values,
  labels,
  size = 280,
  maxValue = 1
}: {
  values: number[]; // length 12
  labels: string[]; // length 12
  size?: number;
  maxValue?: number;
}) {
  const v = values.slice(0, 12).map((x) => clamp01(x / maxValue));
  const l = labels.slice(0, 12);

  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.36;
  const rings = 4;

  const pointsFor = (factor: number) => {
    return v
      .map((val, i) => {
        const angle = (Math.PI * 2 * i) / 12 - Math.PI / 2;
        const r = radius * factor * val;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        return `${x},${y}`;
      })
      .join(" ");
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="max-w-full"
        aria-label="Radar chart 12 dimensions"
      >
        {Array.from({ length: rings }).map((_, idx) => {
          const factor = (idx + 1) / rings;
          const polyPoints = Array.from({ length: 12 }).map((__, i) => {
            const angle = (Math.PI * 2 * i) / 12 - Math.PI / 2;
            const x = cx + Math.cos(angle) * radius * factor;
            const y = cy + Math.sin(angle) * radius * factor;
            return `${x},${y}`;
          }).join(" ");

          return (
            <polygon
              key={idx}
              points={polyPoints}
              fill="none"
              stroke="rgba(15,23,42,0.10)"
              strokeWidth="1"
            />
          );
        })}

        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (Math.PI * 2 * i) / 12 - Math.PI / 2;
          const x2 = cx + Math.cos(angle) * radius;
          const y2 = cy + Math.sin(angle) * radius;
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={x2}
              y2={y2}
              stroke="rgba(15,23,42,0.10)"
              strokeWidth="1"
            />
          );
        })}

        {/* fill */}
        <polygon points={pointsFor(1)} fill="rgba(2,132,199,0.18)" stroke="rgba(2,132,199,0.65)" strokeWidth="2" />
        {/* outline points */}
        {v.map((val, i) => {
          const angle = (Math.PI * 2 * i) / 12 - Math.PI / 2;
          const r = radius * val;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          return <circle key={i} cx={x} cy={y} r={3} fill="rgba(2,132,199,0.9)" />;
        })}
      </svg>

      <div className="grid w-full grid-cols-2 gap-2 text-[12px] leading-snug text-slate-600">
        {l.map((label, i) => (
          <div key={label + i} className="flex items-center justify-between gap-2">
            <span className="truncate">{label}</span>
            <span className="tabular-nums text-slate-500">
              {Math.round((clamp01(v[i]) * 100 + Number.EPSILON) * 1) / 1}
              %
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

