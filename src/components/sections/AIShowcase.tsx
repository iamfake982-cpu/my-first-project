'use client';

import SectionShell from '@/components/ui/SectionShell';
import GlassPanel from '@/components/ui/GlassPanel';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const AICore = dynamic(() => import('@/components/three/AICore'), {
  ssr: false,
});

const features = [
  {
    t: 'Predictive Intent',
    d: 'Anticipates decisions 200ms before cognition completes.',
  },
  { t: 'Zero-shot Reasoning', d: 'Learns novel domains in a single exposure.' },
  {
    t: 'Federated Privacy',
    d: 'Your neural imprint never leaves the local substrate.',
  },
  { t: 'Live Synthesis', d: 'Generates photoreal 3D assets at 120 fps.' },
];

export default function AIShowcase() {
  return (
    <SectionShell id="ai" eyebrow="// neural core" title="Intelligence without friction.">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <GlassPanel className="relative aspect-square min-h-[360px] p-0">
          <AICore />
        </GlassPanel>

        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((f, i) => (
            <motion.div
              key={f.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <GlassPanel className="h-full">
                <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-neon-magenta">
                  <span className="h-1 w-1 rounded-full bg-neon-magenta" />
                  feature 0{i + 1}
                </div>
                <h3 className="mb-2 font-display text-xl">{f.t}</h3>
                <p className="text-sm leading-relaxed text-white/60">{f.d}</p>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
