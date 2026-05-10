'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function HoloLineChart({ label }: { label: string }) {
  const [pts, setPts] = useState<number[]>(() =>
    Array.from({ length: 32 }, () => 40 + Math.random() * 40)
  );
  useEffect(() => {
    const id = setInterval(() => {
      setPts((p) => [...p.slice(1), 30 + Math.random() * 60]);
    }, 900);
    return () => clearInterval(id);
  }, []);

  const w = 280;
  const h = 100;
  const step = w / (pts.length - 1);
  const path = pts
    .map((v, i) => `${i === 0 ? 'M' : 'L'}${i * step} ${h - v}`)
    .join(' ');
  const area = `${path} L${w} ${h} L0 ${h} Z`;

  return (
    <div className="flex h-full flex-col">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/60">
        <span>{label}</span>
        <span className="text-neon-magenta">
          {pts[pts.length - 1].toFixed(1)}
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full">
        <defs>
          <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00e5ff" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#fill)" />
        <motion.path
          d={path}
          fill="none"
          stroke="url(#line)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
