'use client';
import { create } from 'zustand';

interface AppState {
  loaded: boolean;
  setLoaded: (v: boolean) => void;
  audioOn: boolean;
  toggleAudio: () => void;
  theme: 'night' | 'day';
  toggleTheme: () => void;
  quality: 'low' | 'high';
  setQuality: (q: 'low' | 'high') => void;
  activeSection: string;
  setActiveSection: (s: string) => void;
  mouse: { x: number; y: number };
  setMouse: (m: { x: number; y: number }) => void;
  voiceOpen: boolean;
  toggleVoice: () => void;
  easterEggFound: boolean;
  findEasterEgg: () => void;
}

export const useStore = create<AppState>((set) => ({
  loaded: false,
  setLoaded: (v) => set({ loaded: v }),
  audioOn: false,
  toggleAudio: () => set((s) => ({ audioOn: !s.audioOn })),
  theme: 'night',
  toggleTheme: () =>
    set((s) => ({ theme: s.theme === 'night' ? 'day' : 'night' })),
  quality: 'high',
  setQuality: (q) => set({ quality: q }),
  activeSection: 'hero',
  setActiveSection: (s) => set({ activeSection: s }),
  mouse: { x: 0, y: 0 },
  setMouse: (m) => set({ mouse: m }),
  voiceOpen: false,
  toggleVoice: () => set((s) => ({ voiceOpen: !s.voiceOpen })),
  easterEggFound: false,
  findEasterEgg: () => set({ easterEggFound: true }),
}));
