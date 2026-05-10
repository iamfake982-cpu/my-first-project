'use client';

import SectionShell from '@/components/ui/SectionShell';
import GlassPanel from '@/components/ui/GlassPanel';
import { motion } from 'framer-motion';
import { useState } from 'react';

const products = [
  {
    n: 'Aurora Visor',
    s: 'Holographic eyewear',
    c: 'from-neon-cyan to-neon-purple',
  },
  {
    n: 'Pulse Deck',
    s: 'Neural console',
    c: 'from-neon-purple to-neon-magenta',
  },
  { n: 'Orbital Ring', s: 'Biometric band', c: 'from-neon-magenta to-neon-cyan' },
  { n: 'Prism Core', s: 'Quantum processor', c: 'from-neon-cyan to-neon-pink' },
  { n: 'Vector Beam', s: 'Ambient projector', c: 'from-neon-violet to-neon-cyan' },
  { n: 'Echo Node', s: 'Spatial audio', c: 'from-neon-pink to-neon-purple' },
];

export default function Gallery() {
  const [active, setActive] = useState(0);
  return (
    <SectionShell id="gallery" eyebrow="// product matrix" title="Hardware that speaks light.">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-2">
          {products.map((p, i) => (
            <motion.button
              key={p.n}
              data-cursor
              onClick={() => setActive(i)}
              whileHover={{ x: 8 }}
              className={`group relative flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                i === active
                  ? 'border-neon-cyan/60 bg-neon-cyan/5'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/30'
              }`}
            >
              <div>
                <div className="font-display text-lg">{p.n}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                  {p.s}
                </div>
              </div>
              <span className="font-mono text-xs text-neon-cyan">
                0{i + 1}
              </span>
            </motion.button>
          ))}
        </div>

        <GlassPanel tilt={false} className="relative aspect-video overflow-hidden">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div
              className={`relative h-[70%] w-[70%] rounded-3xl bg-gradient-to-br ${products[active].c} opacity-70 blur-[40px]`}
            />
            <div
              className={`absolute flex h-[60%] w-[60%] items-center justify-center rounded-3xl border border-white/20 bg-black/30 backdrop-blur-2xl`}
            >
              <div className="text-center">
                <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
                  holographic preview
                </div>
                <div className="mt-3 font-display text-4xl gradient-text">
                  {products[active].n}
                </div>
                <div className="mt-2 font-mono text-xs text-white/60">
                  {products[active].s}
                </div>
              </div>
            </div>
            <motion.div
              className="pointer-events-none absolute inset-0"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{
                background:
                  'repeating-linear-gradient(0deg, rgba(0,229,255,0.12) 0, rgba(0,229,255,0.12) 1px, transparent 1px, transparent 4px)',
              }}
            />
          </motion.div>
        </GlassPanel>
      </div>
    </SectionShell>
  );
}
