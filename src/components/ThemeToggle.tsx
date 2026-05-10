'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

export default function ThemeToggle() {
  const theme = useStore((s) => s.theme);
  const toggleTheme = useStore((s) => s.toggleTheme);
  const isNight = theme === 'night';

  return (
    <motion.button
      data-cursor
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="holo-border fixed left-5 top-5 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-white/80 backdrop-blur-xl"
    >
      <motion.span
        className="relative block h-4 w-4"
        animate={{ rotate: isNight ? 0 : 180 }}
        transition={{ duration: 0.6 }}
      >
        <span
          className={`absolute inset-0 rounded-full ${
            isNight
              ? 'bg-neon-cyan shadow-[0_0_10px_#00e5ff]'
              : 'bg-yellow-300 shadow-[0_0_10px_#fde047]'
          }`}
        />
      </motion.span>
      {isNight ? 'Night OS' : 'Day OS'}
    </motion.button>
  );
}
