'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';
import { useStore } from '@/store/useStore';

export default function Footer() {
  const easterEggFound = useStore((s) => s.easterEggFound);
  const findEasterEgg = useStore((s) => s.findEasterEgg);

  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        r: Math.random() * 1.4 + 0.5,
        d: Math.random() * 3,
      })),
    []
  );

  // simple constellation lines between nearest points
  const lines = useMemo(() => {
    const ls: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let i = 0; i < stars.length; i++) {
      for (let j = i + 1; j < stars.length; j++) {
        const a = stars[i];
        const b = stars[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 14) ls.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
      }
    }
    return ls;
  }, [stars]);

  return (
    <footer className="relative z-10 mx-auto mt-20 w-full max-w-7xl px-6 pb-14 pt-24 md:px-10">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-8 backdrop-blur-2xl">
        <svg
          viewBox="0 0 100 60"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
        >
          {lines.map((l, i) => (
            <motion.line
              key={i}
              x1={l.x1}
              y1={l.y1}
              x2={l.x2}
              y2={l.y2}
              stroke="#00e5ff"
              strokeOpacity="0.15"
              strokeWidth="0.1"
            />
          ))}
          {stars.map((s, i) => (
            <motion.circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={s.r * 0.2}
              fill="#ffffff"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{
                duration: 2 + s.d,
                repeat: Infinity,
                delay: s.d,
              }}
            />
          ))}
        </svg>

        <div className="relative z-10 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="font-display text-2xl gradient-text">
              NEXUS // 2050
            </div>
            <p className="mt-3 max-w-sm text-sm text-white/50">
              A holographic operating system born in orbit. Crafted in the
              Neon District · Sector 7G.
            </p>
            <button
              data-cursor
              onClick={findEasterEgg}
              className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white/30 transition-colors hover:text-neon-magenta"
            >
              <span>✦</span>
              {easterEggFound ? 'system secret unlocked' : 'look closer'}
            </button>
          </div>

          <div>
            <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-white/40">
              explore
            </div>
            <ul className="space-y-2 text-sm text-white/70">
              {['Vision', 'AI Core', 'Gallery', 'Dashboard', 'Roadmap'].map(
                (l) => (
                  <li key={l}>
                    <a
                      data-cursor
                      href={`#${l.toLowerCase().replace(' ', '')}`}
                      className="transition-colors hover:text-neon-cyan"
                    >
                      {l}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-white/40">
              relay
            </div>
            <ul className="space-y-2 text-sm text-white/70">
              <li>nexus@orbit.2050</li>
              <li>+01 · orbital ring 04</li>
              <li>sector 7G</li>
            </ul>
          </div>
        </div>

        <div className="relative z-10 mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/5 pt-6 font-mono text-[10px] uppercase tracking-widest text-white/40 md:flex-row md:items-center">
          <span>© 2050 NEXUS SYSTEMS — reality is rendered, never owned.</span>
          <span>builds · {new Date().toISOString().slice(0, 10)}</span>
        </div>
      </div>
    </footer>
  );
}
