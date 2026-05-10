'use client';

import dynamic from 'next/dynamic';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import AIShowcase from '@/components/sections/AIShowcase';
import Gallery from '@/components/sections/Gallery';
import Dashboard from '@/components/sections/Dashboard';
import Team from '@/components/sections/Team';
import Timeline from '@/components/sections/Timeline';
import Testimonials from '@/components/sections/Testimonials';
import Pricing from '@/components/sections/Pricing';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import FloatingDock from '@/components/FloatingDock';
import CustomCursor from '@/components/CustomCursor';
import AudioToggle from '@/components/AudioToggle';
import ThemeToggle from '@/components/ThemeToggle';
import VoiceAssistant from '@/components/VoiceAssistant';
import LoadingScreen from '@/components/LoadingScreen';
import EasterEggGame from '@/components/EasterEggGame';

// R3F scenes only on the client.
const ShaderGradient = dynamic(
  () => import('@/components/three/ShaderGradient'),
  { ssr: false }
);
const BackgroundScene = dynamic(
  () => import('@/components/three/BackgroundScene'),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="relative">
      <LoadingScreen />

      {/* Layered backgrounds */}
      <ShaderGradient />
      <BackgroundScene />
      <div className="vignette" />
      <div className="noise" />

      {/* HUD */}
      <CustomCursor />
      <ThemeToggle />
      <AudioToggle />
      <FloatingDock />
      <VoiceAssistant />
      <EasterEggGame />

      {/* Sections */}
      <Hero />
      <About />
      <AIShowcase />
      <Gallery />
      <Dashboard />
      <Team />
      <Timeline />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
