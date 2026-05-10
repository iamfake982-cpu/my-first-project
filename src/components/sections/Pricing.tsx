'use client';

import SectionShell from '@/components/ui/SectionShell';
import GlassPanel from '@/components/ui/GlassPanel';
import MagneticButton from '@/components/ui/MagneticButton';
import { motion } from 'framer-motion';

const tiers = [
  {
    n: 'Pulse',
    p: 0,
    desc: 'Explore the NEXUS substrate.',
    features: [
      'Core holographic shell',
      '1 active node',
      '720p volumetric',
      'Community signal',
    ],
    accent: 'from-neon-cyan/60 to-neon-cyan/0',
  },
  {
    n: 'Aurora',
    p: 48,
    desc: 'For creators & daily operators.',
    features: [
      'Full 3D canvas',
      '5 nodes + hand-off',
      '4K volumetric · bloom',
      'Neural co-pilot',
      'Priority uplink',
    ],
    accent: 'from-neon-purple/60 to-neon-magenta/0',
    highlight: true,
  },
  {
    n: 'Nexus Prime',
    p: 'contact',
    desc: 'Enterprise & orbital fleets.',
    features: [
      'Unlimited nodes',
      'Dedicated quantum lane',
      'Custom shaders',
      '24/7 sentient support',
      'SOC-5 compliance',
    ],
    accent: 'from-neon-magenta/60 to-neon-cyan/0',
  },
];

export default function Pricing() {
  return (
    <SectionShell id="pricing" eyebrow="// access" title="Choose your frequency.">
      <div className="grid gap-6 lg:grid-cols-3">
        {tiers.map((t, i) => (
          <motion.div
            key={t.n}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className={t.highlight ? 'lg:-translate-y-4' : ''}
          >
            <GlassPanel className={`relative h-full ${t.highlight ? 'ring-1 ring-neon-purple/60' : ''}`}>
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${t.accent} opacity-50 blur-2xl`}
              />
              {t.highlight && (
                <div className="absolute right-4 top-4 rounded-full border border-neon-magenta/60 bg-neon-magenta/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-neon-magenta">
                  most chosen
                </div>
              )}
              <div className="relative">
                <h3 className="font-display text-2xl">{t.n}</h3>
                <p className="mt-1 text-sm text-white/60">{t.desc}</p>
                <div className="mt-6 flex items-end gap-2">
                  <span className="font-display text-5xl gradient-text">
                    {typeof t.p === 'number' ? `$${t.p}` : t.p}
                  </span>
                  {typeof t.p === 'number' && (
                    <span className="mb-2 font-mono text-xs text-white/50">
                      / cycle
                    </span>
                  )}
                </div>
                <ul className="mt-6 space-y-2">
                  {t.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-white/70"
                    >
                      <span className="text-neon-cyan">▸</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <MagneticButton>
                    {typeof t.p === 'number' ? 'Activate' : 'Contact'}
                  </MagneticButton>
                </div>
              </div>
            </GlassPanel>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
