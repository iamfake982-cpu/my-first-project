'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';

// Synthesize ambient sci-fi drone via WebAudio — no external asset needed.
function useAmbient(active: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);

  useEffect(() => {
    if (!active) {
      if (ctxRef.current) {
        nodesRef.current.forEach((n) => {
          try {
            (n as OscillatorNode).stop?.();
          } catch {}
          try {
            n.disconnect();
          } catch {}
        });
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
        nodesRef.current = [];
      }
      return;
    }
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AC();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0.0;
    master.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 1.4);
    master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900;
    filter.Q.value = 8;
    filter.connect(master);

    const freqs = [55, 82.4, 110, 164.8, 220];
    const oscs = freqs.map((f, i) => {
      const o = ctx.createOscillator();
      o.type = i % 2 === 0 ? 'sine' : 'sawtooth';
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = 0.12 / (i + 1);
      o.connect(g);
      g.connect(filter);
      o.start();
      return o;
    });

    // Slow LFO on filter for movement
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 400;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    nodesRef.current = [...oscs, lfo, lfoGain, filter, master];

    return () => {
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
      } catch {}
    };
  }, [active]);
}

export default function AudioToggle() {
  const audioOn = useStore((s) => s.audioOn);
  const toggleAudio = useStore((s) => s.toggleAudio);
  useAmbient(audioOn);

  return (
    <motion.button
      data-cursor
      onClick={toggleAudio}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="holo-border fixed right-5 top-5 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-white/80 backdrop-blur-xl"
    >
      <span className="flex h-4 items-end gap-[2px]">
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="w-[2px] bg-neon-cyan"
            animate={{
              height: audioOn ? [4, 14, 6, 12, 4] : 4,
              opacity: audioOn ? 1 : 0.4,
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </span>
      {audioOn ? 'Audio · On' : 'Audio · Off'}
    </motion.button>
  );
}
