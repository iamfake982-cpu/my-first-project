'use client';

import SectionShell from '@/components/ui/SectionShell';
import GlassPanel from '@/components/ui/GlassPanel';
import { motion } from 'framer-motion';

const pillars = [
  {
    k: '01',
    t: 'Neural Symbiosis',
    d: 'We fuse biological intent with machine precision to build interfaces that anticipate thought before it forms.',
  },
  {
    k: '02',
    t: 'Volumetric Design',
    d: 'Every pixel is a photon. Light, depth, and motion are first-class citizens of our design language.',
  },
  {
    k: '03',
    t: 'Quantum Fidelity',
    d: 'From 0.3ms latency to 120fps telemetry — we are engineered for the edge of perception.',
  },
];

export default function About() {
  return (
    <SectionShell id="about" eyebrow="// vision" title="Designing the soul of the machine.">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 text-white/70"
        >
          <p className="text-lg leading-relaxed">
            NEXUS is a holographic operating system for a world where the
            keyboard dissolves into intent. Built atop real-time volumetric
            rendering and federated intelligence, it feels less like software
            and more like the nervous system of a civilization.
          </p>
          <p className="text-base leading-relaxed text-white/50">
            Our mission: craft experiences so fluid they vanish. Our method:
            obsess over every frame, every shader, every microsecond. Our
            horizon: the year 2050 is not a deadline, it is a starting line.
          </p>
          <div className="flex gap-3 font-mono text-[10px] uppercase tracking-widest text-white/40">
            <span>HQ · Orbital Ring 04</span>
            <span>·</span>
            <span>Founded 2047</span>
          </div>
        </motion.div>

        <div className="grid gap-4">
          {pillars.map((p, i) => (
            <motion.div
              key={p.k}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <GlassPanel>
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-neon-cyan">{p.k}</span>
                  <div>
                    <h3 className="mb-1 font-display text-lg">{p.t}</h3>
                    <p className="text-sm leading-relaxed text-white/60">
                      {p.d}
                    </p>
                  </div>
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
