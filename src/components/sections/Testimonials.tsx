'use client';

import SectionShell from '@/components/ui/SectionShell';
import GlassPanel from '@/components/ui/GlassPanel';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const quotes = [
  {
    q: 'Using NEXUS is like hearing the universe think in perfect harmony.',
    n: 'Seren Halcyon',
    r: 'Astrophysicist, Lunar Observatory',
  },
  {
    q: 'Interfaces finally vanished. All that remains is intent.',
    n: 'Iyanu Rhodes',
    r: 'Design Lead, Meridian Labs',
  },
  {
    q: 'The holographic layer feels more alive than most people I know.',
    n: 'Kasimir Vale',
    r: 'Creative Director, Orbital Studios',
  },
  {
    q: 'It broke my definition of what software could emotionally be.',
    n: 'Noor Estes',
    r: 'Composer, Vantablack Symphony',
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % quotes.length), 4800);
    return () => clearInterval(id);
  }, []);

  return (
    <SectionShell id="testimonials" eyebrow="// signal" title="Voices from the other side.">
      <GlassPanel tilt={false} className="mx-auto max-w-3xl">
        <div className="relative min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -30, filter: 'blur(6px)' }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <p className="font-display text-2xl leading-relaxed md:text-3xl">
                <span className="gradient-text">&ldquo;{quotes[idx].q}&rdquo;</span>
              </p>
              <footer className="mt-6 font-mono text-xs uppercase tracking-widest text-white/60">
                — {quotes[idx].n} · <span className="text-white/40">{quotes[idx].r}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {quotes.map((_, i) => (
            <button
              data-cursor
              key={i}
              onClick={() => setIdx(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? 'w-8 bg-neon-cyan' : 'w-2 bg-white/20'
              }`}
            />
          ))}
        </div>
      </GlassPanel>
    </SectionShell>
  );
}
