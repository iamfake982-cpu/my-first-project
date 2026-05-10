'use client';

import SectionShell from '@/components/ui/SectionShell';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  {
    y: '2047',
    t: 'Genesis',
    d: 'First neural substrate breathes. 12 engineers. 1 vision.',
  },
  {
    y: '2048',
    t: 'Holographic Mesh',
    d: 'Volumetric rendering hits real-time 120 fps on consumer hardware.',
  },
  {
    y: '2049',
    t: 'Planetary Scale',
    d: 'Edge nodes deployed across 42 cities and 3 orbital rings.',
  },
  {
    y: '2050',
    t: 'NEXUS Public Launch',
    d: 'The operating system becomes the ambient layer of civilization.',
  },
  {
    y: '2051',
    t: 'Post-Interface',
    d: 'Pure intent computing. Screens become memory.',
  },
];

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <SectionShell id="timeline" eyebrow="// roadmap" title="A chronicle of the future.">
      <div ref={ref} className="relative pl-6 md:pl-0">
        <div className="absolute left-5 top-0 h-full w-px bg-white/10 md:left-1/2" />
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-5 top-0 w-px bg-gradient-to-b from-neon-cyan via-neon-purple to-neon-magenta shadow-[0_0_12px_rgba(0,229,255,0.8)] md:left-1/2"
        />
        <div className="space-y-14">
          {steps.map((s, i) => (
            <motion.div
              key={s.y}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8 }}
              className={`relative grid md:grid-cols-2 md:gap-12 ${
                i % 2 === 1 ? 'md:[&>*:first-child]:col-start-2' : ''
              }`}
            >
              <motion.span
                whileHover={{ scale: 1.3 }}
                className="absolute left-5 top-2 -translate-x-1/2 md:left-1/2"
              >
                <span className="block h-3 w-3 rounded-full bg-neon-cyan shadow-[0_0_12px_rgba(0,229,255,0.9)]" />
              </motion.span>
              <div
                className={`pl-8 md:pl-0 ${i % 2 === 1 ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-neon-magenta">
                  {s.y}
                </div>
                <h3 className="mt-1 font-display text-2xl gradient-text">
                  {s.t}
                </h3>
                <p className="mt-2 text-sm text-white/60">{s.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
