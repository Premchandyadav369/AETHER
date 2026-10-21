'use client';

import React from 'react';
import { GeistSans } from 'geist/font/sans';
import { Space_Grotesk, IBM_Plex_Mono } from 'next/font/google';
import { TabProvider } from './TabContext';
import Navigation from './components/proteus/Navigation';
import './globals.css';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });
const ibmPlexMono = IBM_Plex_Mono({ weight: ['400', '500', '600', '700'], subsets: ['latin'], variable: '--font-ibm-plex-mono' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}>
      <body className="bg-black text-white min-h-screen flex flex-col relative tracking-[-0.02em] selection:bg-[#e8702a]/30 selection:text-white">
        <TabProvider>
          {/* Global Background Ambient Atmospheric Lighting */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-[#e8702a]/5 rounded-full blur-[140px]" />
            <div className="absolute top-1/3 right-10 w-[500px] h-[350px] bg-slate-800/10 rounded-full blur-[120px]" />
          </div>

          {/* Global PROTEUS Top Fixed Navigation */}
          <Navigation />

          {/* Main Content Area */}
          <main className="flex-1 relative z-10 w-full">
            {children}
          </main>
        </TabProvider>
      </body>
    </html>
  );
}
