'use client';

import { motion } from 'framer-motion';

export default function HoloBarChart({
  data,
  label,
}: {
  data: { k: string; v: number }[];
  label: string;
}) {
  const max = Math.max(...data.map((d) => d.v), 1);
  return (
    <div className="flex h-full flex-col">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-white/60">
        <span>{label}</span>
        <span className="text-neon-cyan">live</span>
      </div>
      <div className="flex flex-1 items-end gap-1.5">
        {data.map((d, i) => (
          <div key={d.k} className="group flex flex-1 flex-col items-center gap-1">
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              whileInView={{
                height: `${(d.v / max) * 100}%`,
                opacity: 1,
              }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.04, ease: 'easeOut' }}
              className="w-full rounded-sm bg-gradient-to-t from-neon-blue/80 via-neon-purple/80 to-neon-magenta/80 shadow-[0_0_12px_rgba(0,229,255,0.6)] group-hover:shadow-[0_0_20px_rgba(236,72,153,0.8)]"
            />
            <span className="font-mono text-[9px] text-white/40">{d.k}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
