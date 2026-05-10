'use client';

import { useEffect, useRef } from 'react';
import { lerp } from '@/lib/utils';

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const hovering = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    const onDown = () => ring.current?.classList.add('scale-75');
    const onUp = () => ring.current?.classList.remove('scale-75');

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      hovering.current =
        !!t.closest('a, button, [data-magnetic], input, textarea, [data-cursor]');
      if (ring.current) {
        ring.current.style.borderColor = hovering.current
          ? 'rgba(236,72,153,0.9)'
          : 'rgba(0,229,255,0.8)';
        ring.current.style.transform = hovering.current
          ? 'translate3d(-50%,-50%,0) scale(1.6)'
          : 'translate3d(-50%,-50%,0) scale(1)';
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('mouseover', onOver);

    let raf = 0;
    const tick = () => {
      dotPos.current.x = lerp(dotPos.current.x, mouse.current.x, 0.5);
      dotPos.current.y = lerp(dotPos.current.y, mouse.current.y, 0.5);
      ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.18);
      ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.18);
      if (dot.current)
        dot.current.style.transform = `translate3d(${dotPos.current.x}px,${dotPos.current.y}px,0)`;
      if (ring.current)
        ring.current.style.left = `${ringPos.current.x}px`;
      if (ring.current)
        ring.current.style.top = `${ringPos.current.y}px`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue shadow-[0_0_12px_#00e5ff] mix-blend-difference"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-9 w-9 rounded-full border transition-[transform,border-color] duration-200"
        style={{ transform: 'translate3d(-50%,-50%,0)', borderColor: 'rgba(0,229,255,0.8)' }}
      />
    </>
  );
}
