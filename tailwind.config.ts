import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          blue: '#00e5ff',
          cyan: '#22d3ee',
          purple: '#a855f7',
          magenta: '#ec4899',
          violet: '#7c3aed',
          pink: '#f472b6',
        },
        abyss: {
          900: '#030014',
          800: '#060224',
          700: '#0a0438',
          600: '#120a4a',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scan 4s linear infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'blur(8px)' },
          '50%': { opacity: '1', filter: 'blur(16px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        neon: '0 0 20px rgba(0,229,255,0.6), 0 0 40px rgba(168,85,247,0.4)',
        'neon-lg': '0 0 40px rgba(0,229,255,0.8), 0 0 80px rgba(168,85,247,0.6)',
      },
    },
  },
  plugins: [],
};

export default config;
