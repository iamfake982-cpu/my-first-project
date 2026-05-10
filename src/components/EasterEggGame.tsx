'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';

interface Orb {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function EasterEggGame() {
  const easterEggFound = useStore((s) => s.easterEggFound);
  const [open, setOpen] = useState(false);
  const [score, setScore] = useState(0);
  const [orbs, setOrbs] = useState<Orb[]>([]);

  useEffect(() => {
    if (easterEggFound) setOpen(true);
  }, [easterEggFound]);

  useEffect(() => {
    if (!open) return;
    let id = 0;
    const spawn = setInterval(() => {
      setOrbs((o) => [
        ...o,
        {
          id: ++id,
          x: Math.random() * 90 + 5,
          y: 10,
          vx: (Math.random() - 0.5) * 0.4,
          vy: 0.4 + Math.random() * 0.4,
        },
      ]);
    }, 700);
    const tick = setInterval(() => {
      setOrbs((o) =>
        o
          .map((p) => ({ ...p, x: p.x + p.vx, y: p.y + p.vy }))
          .filter((p) => p.y < 95 && p.x > 0 && p.x < 100)
      );
    }, 16);
    return () => {
      clearInterval(spawn);
      clearInterval(tick);
    };
  }, [open]);

  const pop = (id: number) => {
    setOrbs((o) => o.filter((p) => p.id !== id));
    setScore((s) => s + 1);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 backdrop-blur-lg"
        >
          <motion.div
            initial={{ scale: 0.85, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, y: 40 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="holo-border relative h-[70vh] w-[min(520px,90vw)] overflow-hidden rounded-3xl border border-white/15 bg-abyss-800/80"
          >
            <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between border-b border-white/10 bg-black/40 px-4 py-3 font-mono text-[10px] uppercase tracking-widest">
              <span className="text-neon-cyan">// orb catcher · v0.50</span>
              <span className="text-white/70">score: {score}</span>
              <button
                data-cursor
                onClick={() => setOpen(false)}
                className="text-white/60 hover:text-white"
              >
                ×
              </button>
            </div>
            <div className="absolute inset-0 grid-bg opacity-20" />
            {orbs.map((p) => (
              <button
                data-cursor
                key={p.id}
                onClick={() => pop(p.id)}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                <motion.span
                  whileHover={{ scale: 1.4 }}
                  className="block h-7 w-7 rounded-full bg-gradient-to-br from-neon-cyan to-neon-magenta shadow-[0_0_20px_#00e5ff]"
                />
              </button>
            ))}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-widest text-white/40">
              pop the orbs. press × to return.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
