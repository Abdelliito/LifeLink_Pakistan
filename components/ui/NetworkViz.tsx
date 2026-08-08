"use client";

import { useRef } from "react";

export function NetworkViz({ nodes = 18 }: { nodes?: number }) {
  const pts = useRef(
    Array.from({ length: nodes }, () => ({
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
      r: 2 + Math.random() * 3,
      delay: Math.random() * 4,
    }))
  );

  const lines: Array<[number, number]> = [];
  pts.current.forEach((a, i) => {
    pts.current.forEach((b, j) => {
      if (j <= i) return;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 30) lines.push([i, j]);
    });
  });

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full opacity-60" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {lines.map(([i, j], k) => (
        <line
          key={k}
          x1={pts.current[i].x}
          y1={pts.current[i].y}
          x2={pts.current[j].x}
          y2={pts.current[j].y}
          stroke="rgba(178,24,24,0.35)"
          strokeWidth="0.4"
          style={{ animation: `networkPulse ${3 + Math.random() * 3}s ${Math.random() * 2}s ease-in-out infinite` }}
        />
      ))}
      {pts.current.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={p.r}
          fill="rgba(199,40,40,0.7)"
          style={{ animation: `networkPulse ${2 + Math.random() * 2}s ${p.delay}s ease-in-out infinite` }}
        />
      ))}
    </svg>
  );
}
