'use client';

import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Search, Command, Atom, ShieldAlert } from 'lucide-react';

export type AetherNavRoute =
  | 'home'
  | 'platform'
  | 'results'
  | 'targets'
  | 'molecules'
  | 'benchmarks'
  | 'methodology'
  | 'limitations'
  | 'visualizations';

interface GlobalHeaderProps {
  currentRoute: AetherNavRoute;
  onNavigate: (route: AetherNavRoute) => void;
  onOpenSearch?: () => void;
}

const NAV_LINKS: { label: string; route: AetherNavRoute }[] = [
  { label: 'Platform', route: 'platform' },
  { label: 'Results', route: 'results' },
  { label: 'Targets', route: 'targets' },
  { label: 'Molecules', route: 'molecules' },
  { label: 'Benchmarks', route: 'benchmarks' },
  { label: 'Methodology', route: 'methodology' },
  { label: 'Limitations', route: 'limitations' }
];

export default function GlobalHeader({
  currentRoute,
  onNavigate,
  onOpenSearch
}: GlobalHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: AetherNavRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5 select-none bg-black/60 backdrop-blur-xl border-b border-white/10 transition-all duration-300"
      aria-label="Main AETHER-RAMI Navigation"
    >
      {/* Brand: Wordmark & Foundation Model Badge */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-white group focus:outline-none rounded-lg p-1 text-left cursor-pointer"
        >
          {/* Geometric Diamond Molecule Logo */}
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#e8702a] via-orange-600 to-neutral-900 border border-white/20 flex items-center justify-center text-white shadow-[0_0_12px_rgba(232,112,42,0.4)]">
            <Atom className="w-4 h-4 text-white" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-white text-lg font-bold tracking-tight leading-none font-sans">
                AETHER-RAMI
              </span>
              <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-[#e8702a]/20 text-[#e8702a] border border-[#e8702a]/40 uppercase">
                V10 OMEGA
              </span>
            </div>
            <span className="text-[8px] font-mono tracking-[0.2em] text-white/40 uppercase mt-0.5">
              Geometric Foundation Model
            </span>
          </div>
        </button>
      </div>

      {/* Desktop Center Pill Navigation */}
      <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-2 py-1.5 items-center gap-1 shadow-xl">
        {NAV_LINKS.map((item) => {
          const isActive = currentRoute === item.route;
          return (
            <button
              key={item.label}
              onClick={() => handleNav(item.route)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 focus:outline-none cursor-pointer ${
                isActive
                  ? 'bg-white text-gray-950 font-semibold shadow-sm'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Desktop Actions */}
      <div className="hidden md:flex items-center gap-3">
        <button
          onClick={onOpenSearch}
          className="px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 text-xs font-mono flex items-center gap-2 cursor-pointer transition-colors"
          title="Command Palette (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5 text-[#e8702a]" />
          <span>Search</span>
          <kbd className="px-1 py-0.5 rounded bg-white/10 text-white/50 text-[9px]">Ctrl+K</kbd>
        </button>

        <button
          onClick={() => handleNav('platform')}
          className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-[#e8702a]/30 active:scale-95 flex items-center gap-1.5 cursor-pointer"
        >
          <span>Explore Platform</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Mobile Hamburger Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
        aria-expanded={mobileMenuOpen}
        className="lg:hidden h-10 w-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors hover:bg-white/25 focus:outline-none cursor-pointer"
      >
        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Sliding Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-4 top-20 bg-neutral-950/95 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 flex flex-col gap-3 shadow-2xl z-[110] animate-in fade-in zoom-in-95 duration-200 text-white">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/40">
              AETHER-RAMI V10 Platform
            </span>
            <span className="text-[9px] font-mono text-[#e8702a]">Research Build</span>
          </div>

          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.label}
                  onClick={() => handleNav(item.route)}
                  className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-white text-gray-950 font-semibold'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <div className="w-2 h-2 rounded-full bg-[#e8702a]" />}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch?.();
              }}
              className="w-full bg-white/10 text-white text-xs font-semibold py-3 rounded-2xl border border-white/15 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#e8702a]" />
              <span>Open Global Search</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleNav('platform');
              }}
              className="w-full bg-[#e8702a] text-white text-xs font-semibold py-3 rounded-2xl hover:bg-[#d2611f] transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore Platform</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
