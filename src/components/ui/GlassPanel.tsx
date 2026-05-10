'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { type MouseEvent, type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';

export default function GlassPanel({
  children,
  className,
  tilt = true,
}: {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 15,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 15,
  });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tilt || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={tilt ? { rotateX, rotateY, transformPerspective: 1200 } : {}}
      className={cn(
        'glass-strong holo-border relative overflow-hidden rounded-2xl p-6',
        className
      )}
    >
      <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-30 [mask-image:linear-gradient(black,transparent_60%)]">
        <div className="absolute inset-0 animate-scan bg-gradient-to-b from-transparent via-neon-cyan/20 to-transparent" />
      </div>
      {children}
    </motion.div>
  );
}
