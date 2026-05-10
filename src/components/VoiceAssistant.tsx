'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { useStore } from '@/store/useStore';

const fakeReplies = [
  'Synchronizing with orbital relay · signal locked.',
  'Neural lattice coherence at 99.4%. All systems nominal.',
  'Scanning quantum uplink… 3 new data nodes discovered.',
  'Rendering holographic envelope for sector 7G.',
];

export default function VoiceAssistant() {
  const voiceOpen = useStore((s) => s.voiceOpen);
  const toggleVoice = useStore((s) => s.toggleVoice);
  const [msgs, setMsgs] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Hello, commander. How can I assist?' },
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    const u = input;
    setInput('');
    setMsgs((m) => [...m, { role: 'user', text: u }]);
    setTimeout(() => {
      const r = fakeReplies[Math.floor(Math.random() * fakeReplies.length)];
      setMsgs((m) => [...m, { role: 'ai', text: r }]);
    }, 650);
  };

  return (
    <>
      <motion.button
        data-cursor
        onClick={toggleVoice}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="holo-border fixed bottom-28 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-black/60 backdrop-blur-xl"
      >
        <motion.span
          className="absolute inset-0 rounded-full bg-neon-magenta/30 blur-xl"
          animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
        <span className="relative text-xl text-neon-magenta drop-shadow-[0_0_10px_#ec4899]">
          ◌
        </span>
      </motion.button>

      <AnimatePresence>
        {voiceOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            className="glass-strong fixed bottom-48 right-6 z-50 flex w-[min(380px,calc(100vw-3rem))] flex-col overflow-hidden rounded-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <motion.span
                  className="h-2 w-2 rounded-full bg-neon-cyan"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
                <span className="font-mono text-xs tracking-widest text-white/80">
                  N.E.X.U.S · VOICE
                </span>
              </div>
              <button
                onClick={toggleVoice}
                data-cursor
                className="text-white/60 hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="max-h-60 space-y-2 overflow-y-auto px-4 py-3">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] rounded-xl px-3 py-2 font-mono text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'ml-auto border border-neon-cyan/40 bg-neon-cyan/10 text-white'
                      : 'border border-neon-purple/40 bg-neon-purple/10 text-white/90'
                  }`}
                >
                  {m.text}
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-2 border-t border-white/10 px-3 py-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Ask NEXUS…"
                className="flex-1 bg-transparent font-mono text-xs text-white placeholder:text-white/30 focus:outline-none"
              />
              <button
                data-cursor
                onClick={send}
                className="holo-border rounded-md border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-neon-cyan hover:bg-white/10"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
