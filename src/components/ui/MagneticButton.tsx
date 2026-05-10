'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export default function MagneticButton({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  return (
    <motion.button
      ref={ref}
      data-magnetic
      onClick={onClick}
      onMouseMove={(e) => {
        const rect = ref.current!.getBoundingClientRect();
        const mx = e.clientX - rect.left - rect.width / 2;
        const my = e.clientY - rect.top - rect.height / 2;
        x.set(mx * 0.35);
        y.set(my * 0.35);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: sx, y: sy }}
      className={cn(
        'holo-border group relative inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 py-3 font-display text-xs uppercase tracking-[0.3em] text-white backdrop-blur-xl transition-colors hover:bg-white/10',
        className
      )}
    >
      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-cyan/0 via-neon-cyan/25 to-neon-magenta/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
