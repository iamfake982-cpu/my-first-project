'use client';

import SectionShell from '@/components/ui/SectionShell';
import GlassPanel from '@/components/ui/GlassPanel';
import HoloBarChart from '@/components/ui/HoloBarChart';
import HoloLineChart from '@/components/ui/HoloLineChart';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const Globe = dynamic(() => import('@/components/three/Globe'), { ssr: false });

function useLiveNumber(base: number, range: number, ms = 1200) {
  const [v, setV] = useState(base);
  useEffect(() => {
    const id = setInterval(() => {
      setV(base + (Math.random() - 0.5) * range);
    }, ms);
    return () => clearInterval(id);
  }, [base, range, ms]);
  return v;
}

export default function Dashboard() {
  const users = useLiveNumber(1243892, 8000);
  const latency = useLiveNumber(0.3, 0.08);
  const throughput = useLiveNumber(98.4, 1.2);
  const bar = Array.from({ length: 12 }, (_, i) => ({
    k: `${i + 1}`,
    v: 20 + Math.random() * 80,
  }));

  return (
    <SectionShell id="stats" eyebrow="// live telemetry" title="Real-time signal from 200 planets.">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-[auto_260px_260px]">
        <GlassPanel className="md:col-span-2 md:row-span-2">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/60">
            <span>global coverage</span>
            <span className="text-neon-cyan">online</span>
          </div>
          <div className="relative -m-2 aspect-square w-[calc(100%+1rem)]">
            <Globe />
          </div>
        </GlassPanel>

        <GlassPanel>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-white/50">
            active users
          </div>
          <motion.div
            key={Math.floor(users)}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl text-neon-cyan"
          >
            {Math.floor(users).toLocaleString()}
          </motion.div>
          <div className="mt-2 text-[11px] text-white/40">+4.2% / min</div>
        </GlassPanel>

        <GlassPanel>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-white/50">
            avg latency
          </div>
          <div className="font-display text-3xl text-neon-magenta">
            {latency.toFixed(2)}ms
          </div>
          <div className="mt-2 text-[11px] text-white/40">sector 7G</div>
        </GlassPanel>

        <GlassPanel>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-white/50">
            neural throughput
          </div>
          <div className="font-display text-3xl text-neon-purple">
            {throughput.toFixed(1)}%
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div
              style={{ width: `${throughput}%` }}
              className="h-full bg-gradient-to-r from-neon-purple to-neon-magenta transition-all duration-700"
            />
          </div>
        </GlassPanel>

        <GlassPanel className="md:col-span-2">
          <HoloBarChart data={bar} label="packet flow" />
        </GlassPanel>

        <GlassPanel className="md:col-span-2">
          <HoloLineChart label="quantum signal" />
        </GlassPanel>
      </div>
    </SectionShell>
  );
}
