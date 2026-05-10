'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';

export default function LoadingScreen() {
  const loaded = useStore((s) => s.loaded);
  const setLoaded = useStore((s) => s.setLoaded);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 8 + 2;
      if (p >= 100) {
        p = 100;
        clearInterval(id);
        setTimeout(() => setLoaded(true), 500);
      }
      setProgress(p);
    }, 120);
    return () => clearInterval(id);
  }, [setLoaded]);

  return (
    <AnimatePresence>
      {!loaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-abyss-900"
        >
          <div className="grid-bg absolute inset-0 opacity-30" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.25),transparent_60%)]" />

          <div className="relative flex flex-col items-center gap-6">
            <div className="relative h-40 w-40">
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-neon-blue/40"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-2 rounded-full border-2 border-neon-purple/40 border-dashed"
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-6 rounded-full border border-neon-magenta/60"
                animate={{ rotate: 360 }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="font-mono text-2xl font-bold gradient-text">
                  {Math.floor(progress)}%
                </div>
              </div>
              <motion.div
                className="absolute inset-0 rounded-full bg-neon-blue/20 blur-3xl"
                animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>

            <div className="font-display text-xs tracking-[0.4em] text-neon-cyan/80">
              BOOTING HOLOGRAPHIC CORE
            </div>

            <div className="relative h-1 w-64 overflow-hidden rounded-full bg-white/5">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-magenta"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>

            <div className="flex gap-1">
              {Array.from({ length: 24 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="h-6 w-0.5 origin-bottom bg-neon-cyan/70"
                  animate={{
                    scaleY: [0.2, 1, 0.2],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 1.1,
                    repeat: Infinity,
                    delay: i * 0.05,
                  }}
                />
              ))}
            </div>

            <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
              &gt; initializing quantum subroutines
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
