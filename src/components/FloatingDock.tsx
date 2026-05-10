'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

const items = [
  { id: 'hero', label: 'Home', icon: '◉' },
  { id: 'about', label: 'Vision', icon: '◇' },
  { id: 'ai', label: 'AI Core', icon: '✦' },
  { id: 'gallery', label: 'Gallery', icon: '◈' },
  { id: 'stats', label: 'Dashboard', icon: '▤' },
  { id: 'team', label: 'Team', icon: '◐' },
  { id: 'timeline', label: 'Roadmap', icon: '∆' },
  { id: 'testimonials', label: 'Voices', icon: '◍' },
  { id: 'pricing', label: 'Plans', icon: '☰' },
  { id: 'contact', label: 'Contact', icon: '✉' },
];

function DockItem({
  mouseX,
  icon,
  label,
  id,
}: {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  icon: string;
  label: string;
  id: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const distance = useTransform(mouseX, (v) => {
    const bounds = ref.current?.getBoundingClientRect() ?? {
      x: 0,
      width: 0,
    };
    return v - bounds.x - bounds.width / 2;
  });
  const sizeTransform = useTransform(distance, [-120, 0, 120], [40, 68, 40]);
  const size = useSpring(sizeTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <motion.button
      ref={ref}
      data-cursor
      onClick={() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }}
      style={{ width: size, height: size }}
      className="group relative flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-xl transition-colors hover:border-neon-cyan/60"
    >
      <span className="text-neon-cyan drop-shadow-[0_0_6px_rgba(0,229,255,0.8)]">
        {icon}
      </span>
      <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-white/10 bg-black/70 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-white/80 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
        {label}
      </span>
    </motion.button>
  );
}

export default function FloatingDock() {
  const mouseX = useMotionValue<number>(Infinity);
  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 px-4">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className={cn(
          'holo-border pointer-events-auto flex items-end gap-2 rounded-[28px] border border-white/10 bg-black/40 px-3 py-2 backdrop-blur-2xl',
          'shadow-[0_20px_60px_rgba(0,229,255,0.15)]'
        )}
      >
        {items.map((it) => (
          <DockItem key={it.id} mouseX={mouseX} {...it} />
        ))}
      </motion.div>
    </div>
  );
}
