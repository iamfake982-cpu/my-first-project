import type { Metadata, Viewport } from 'next';
import { Orbitron, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const display = Orbitron({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NEXUS // 2050 — Next-Gen Holographic OS',
  description:
    'An immersive cinematic 3D experience: neural networks, holograms, and volumetric light from the year 2050.',
  keywords: [
    'WebGL',
    'Three.js',
    'React Three Fiber',
    'Futuristic',
    'Cyberpunk',
    'Holographic',
  ],
  openGraph: {
    title: 'NEXUS // 2050',
    description: 'Step inside a living digital universe.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#030014',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable}`}
      data-theme="night"
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
