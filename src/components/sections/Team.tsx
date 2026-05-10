'use client';

import SectionShell from '@/components/ui/SectionShell';
import { motion } from 'framer-motion';

const team = [
  { n: 'Kai Aurelia', r: 'Chief Architect', c: 'from-neon-cyan to-neon-purple' },
  { n: 'Mira Voss', r: 'Neural Systems', c: 'from-neon-purple to-neon-magenta' },
  { n: 'Dax Orin', r: 'Hologram Engineer', c: 'from-neon-magenta to-neon-cyan' },
  { n: 'Rin Takeda', r: 'Design Synth', c: 'from-neon-violet to-neon-pink' },
];

export default function Team() {
  return (
    <SectionShell id="team" eyebrow="// operators" title="Minds behind the machine.">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {team.map((p, i) => (
          <motion.div
            key={p.n}
            initial={{ opacity: 0, y: 40, rotateX: -20 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            whileHover={{ y: -8 }}
            className="holo-border group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl"
            style={{ transformPerspective: 1200 }}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${p.c} opacity-20 transition-opacity duration-500 group-hover:opacity-40`}
            />
            <div className="absolute inset-0 [mask-image:linear-gradient(black,transparent_70%)]">
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent"
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
            </div>
            <div
              className="relative z-10 flex h-full flex-col justify-between"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="flex items-start justify-between font-mono text-[10px] uppercase tracking-widest text-white/60">
                <span>id · 0{i + 1}</span>
                <motion.span
                  className="h-2 w-2 rounded-full bg-neon-cyan"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                />
              </div>
              <div className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-xl">
                <div
                  className={`absolute inset-2 rounded-full bg-gradient-to-br ${p.c} opacity-60 blur-xl`}
                />
                <span className="relative font-display text-3xl gradient-text">
                  {p.n[0]}
                </span>
              </div>
              <div>
                <div className="font-display text-sm">{p.n}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-neon-cyan/80">
                  {p.r}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
