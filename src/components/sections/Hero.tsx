'use client';

import { motion } from 'framer-motion';
import ParticleField from '@/components/ParticleField';
import MagneticButton from '@/components/ui/MagneticButton';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen w-full items-center justify-center overflow-hidden px-6"
    >
      <div className="pointer-events-none absolute inset-0">
        <ParticleField />
      </div>

      <div className="absolute inset-x-0 top-28 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.4em] text-white/40"
        >
          <span>NEXUS.OS v12.50</span>
          <span className="hidden md:inline">// sector 7G // reality stable</span>
          <span>{new Date().getUTCFullYear() + 24}</span>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.4em] text-neon-cyan backdrop-blur-xl"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
          </span>
          welcome to the year 2050
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl md:text-[8rem]"
        >
          <span className="block">STEP INSIDE</span>
          <span className="block gradient-text neon-text">THE NEXUS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg"
        >
          A holographic operating system from the next century. Neural networks,
          volumetric light, and living data — orchestrated in real time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            onClick={() =>
              document
                .getElementById('ai')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Initialize Demo
          </MagneticButton>
          <MagneticButton
            onClick={() =>
              document
                .getElementById('contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Request Access
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1.2 }}
          className="mt-20 grid w-full max-w-4xl grid-cols-3 gap-4 font-mono text-xs text-white/50"
        >
          {[
            ['Latency', '0.3ms'],
            ['Active nodes', '4,812'],
            ['Neural health', '99.98%'],
          ].map(([k, v]) => (
            <div
              key={k}
              className="holo-border rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur"
            >
              <div className="text-[9px] uppercase tracking-widest text-white/40">
                {k}
              </div>
              <div className="mt-1 text-lg text-neon-cyan">{v}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center font-mono text-[10px] uppercase tracking-[0.4em] text-white/40"
      >
        scroll to explore
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="mx-auto mt-2 h-8 w-px bg-gradient-to-b from-neon-cyan to-transparent"
        />
      </motion.div>
    </section>
  );
}
