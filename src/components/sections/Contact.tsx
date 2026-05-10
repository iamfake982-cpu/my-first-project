'use client';

import SectionShell from '@/components/ui/SectionShell';
import GlassPanel from '@/components/ui/GlassPanel';
import MagneticButton from '@/components/ui/MagneticButton';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', msg: '' });

  return (
    <SectionShell id="contact" eyebrow="// uplink" title="Open a secure channel.">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6 text-white/70">
          <p className="text-base leading-relaxed">
            Every transmission is encrypted end-to-end through a 4096-bit
            quantum lattice. We reply within one orbital rotation.
          </p>
          <div className="space-y-3 font-mono text-xs uppercase tracking-widest text-white/50">
            <div>
              <div className="text-white/30">relay</div>
              <div className="text-neon-cyan">nexus@orbit.2050</div>
            </div>
            <div>
              <div className="text-white/30">coordinates</div>
              <div>37.7749° N · 122.4194° W · alt 4.2km</div>
            </div>
            <div>
              <div className="text-white/30">response window</div>
              <div>≤ 24h</div>
            </div>
          </div>
        </div>

        <GlassPanel tilt={false}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="grid gap-4"
          >
            {[
              { k: 'name', label: 'Handle', placeholder: 'cmdr.aurelia' },
              { k: 'email', label: 'Relay', placeholder: 'you@orbit.2050' },
            ].map((f) => (
              <label key={f.k} className="block">
                <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-white/50">
                  {f.label}
                </div>
                <input
                  required
                  value={form[f.k as keyof typeof form]}
                  onChange={(e) =>
                    setForm({ ...form, [f.k]: e.target.value })
                  }
                  placeholder={f.placeholder}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-sm text-white placeholder:text-white/25 transition-colors focus:border-neon-cyan/60 focus:outline-none focus:ring-2 focus:ring-neon-cyan/20"
                />
              </label>
            ))}
            <label className="block">
              <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-white/50">
                Transmission
              </div>
              <textarea
                required
                rows={5}
                value={form.msg}
                onChange={(e) => setForm({ ...form, msg: e.target.value })}
                placeholder="// speak to the core…"
                className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-sm text-white placeholder:text-white/25 transition-colors focus:border-neon-cyan/60 focus:outline-none focus:ring-2 focus:ring-neon-cyan/20"
              />
            </label>
            <div className="flex items-center justify-between pt-2">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: sent ? 1 : 0 }}
                className="font-mono text-[10px] uppercase tracking-widest text-neon-cyan"
              >
                {sent && '✓ signal dispatched to orbital relay'}
              </motion.span>
              <MagneticButton>Transmit</MagneticButton>
            </div>
          </form>
        </GlassPanel>
      </div>
    </SectionShell>
  );
}
