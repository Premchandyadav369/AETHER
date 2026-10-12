'use client';

import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Atom, Scan, Dna, Activity, Layers3, Bot, Compass, Sparkles } from 'lucide-react';
import { useTab, SectionTab } from '../../TabContext';

export type ProteusNavTab =
  | 'Hero'
  | 'Structure'
  | 'Residues'
  | 'Binding Sites'
  | 'Proteins'
  | 'Analysis'
  | 'Live View'
  | 'Beginner';

interface NavigationProps {
  className?: string;
  onGetStarted?: () => void;
}

const NAV_ITEMS: { label: ProteusNavTab; tabKey: SectionTab }[] = [
  { label: 'Hero', tabKey: 'proteus' },
  { label: 'Structure', tabKey: 'proteins' },
  { label: 'Residues', tabKey: 'precision' },
  { label: 'Binding Sites', tabKey: 'docking' },
  { label: 'Proteins', tabKey: 'generator' },
  { label: 'Analysis', tabKey: 'digitaltwin' },
  { label: 'Live View', tabKey: 'intelligence' },
  { label: 'Beginner', tabKey: 'beginner' }
];

export default function Navigation({
  className = '',
  onGetStarted
}: NavigationProps) {
  const { activeTab, setActiveTab, setIsCopilotOpen, setIsCommandPaletteOpen } = useTab();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectTab = (tabKey: SectionTab) => {
    setActiveTab(tabKey);
    setMobileMenuOpen(false);
  };

  // Determine which nav item is active
  const currentNav = NAV_ITEMS.find(n => n.tabKey === activeTab) || NAV_ITEMS[0];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5 select-none bg-black/40 backdrop-blur-md border-b border-white/5 transition-all duration-300 ${className}`}
      aria-label="Main Navigation"
    >
      {/* Brand: Geometric Logo + Wordmark */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => handleSelectTab('proteus')}
          className="flex items-center gap-3 text-white group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg p-1 text-left"
        >
          {/* Geometric Structural / Molecular Diamond Logo (26x26) */}
          <svg
            width="26"
            height="26"
            viewBox="0 0 256 256"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <polygon
              points="128,18 238,128 128,238 18,128"
              stroke="#FFFFFF"
              strokeWidth="14"
              strokeLinejoin="round"
              fill="rgba(255, 255, 255, 0.04)"
            />
            <circle cx="128" cy="128" r="32" stroke="#FFFFFF" strokeWidth="12" fill="#000000" />
            <circle cx="128" cy="128" r="10" fill="#e8702a" />
            <line x1="128" y1="18" x2="128" y2="96" stroke="#FFFFFF" strokeWidth="10" strokeDasharray="6 4" />
            <line x1="128" y1="160" x2="128" y2="238" stroke="#FFFFFF" strokeWidth="10" strokeDasharray="6 4" />
            <line x1="18" y1="128" x2="96" y2="128" stroke="#FFFFFF" strokeWidth="10" strokeDasharray="6 4" />
            <line x1="160" y1="128" x2="238" y2="128" stroke="#FFFFFF" strokeWidth="10" strokeDasharray="6 4" />
          </svg>

          <div className="flex flex-col">
            <span className="text-white text-2xl font-playfair italic font-medium tracking-tight leading-none">
              PROTEUS
            </span>
            <span className="text-[8px] font-mono tracking-[0.24em] text-white/40 uppercase mt-0.5">
              Structural Biology / AI
            </span>
          </div>
        </button>
      </div>

      {/* Desktop Center Pill Navigation */}
      <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-2 py-1.5 items-center gap-1 shadow-xl">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.tabKey;
          return (
            <button
              key={item.label}
              onClick={() => handleSelectTab(item.tabKey)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                isActive
                  ? 'bg-white text-gray-900 shadow-sm font-semibold'
                  : 'text-white/80 hover:bg-white/15 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Desktop Actions & Copilot */}
      <div className="hidden md:flex items-center gap-2.5">
        <button
          onClick={() => setIsCopilotOpen(true)}
          className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-xs transition-all flex items-center gap-1.5 backdrop-blur-md"
        >
          <Bot className="w-3.5 h-3.5 text-[#e8702a]" />
          <span>AI Copilot</span>
        </button>

        <button
          onClick={() => {
            if (onGetStarted) {
              onGetStarted();
            } else {
              handleSelectTab('proteins');
            }
          }}
          className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-[#e8702a]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-95 flex items-center gap-1.5"
        >
          <span>Explore Structure</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Mobile Hamburger Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
        aria-expanded={mobileMenuOpen}
        className="md:hidden h-10 w-10 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Sliding Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 bg-black/95 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 flex flex-col gap-3 shadow-2xl z-[110] animate-in fade-in zoom-in-95 duration-200">
          <div className="flex flex-col gap-1 pb-2 border-b border-white/10">
            <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/40">
              Structural Navigation
            </span>
          </div>

          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.tabKey;
              return (
                <button
                  key={item.label}
                  onClick={() => handleSelectTab(item.tabKey)}
                  className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-white text-gray-900 font-semibold'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <div className="w-2 h-2 rounded-full bg-[#e8702a]" />}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsCopilotOpen(true);
              }}
              className="w-full bg-white/10 text-white text-xs font-semibold py-3 rounded-2xl border border-white/20 flex items-center justify-center gap-1.5"
            >
              <Bot className="w-3.5 h-3.5 text-[#e8702a]" />
              <span>Open AI Copilot</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleSelectTab('proteins');
              }}
              className="w-full bg-[#e8702a] text-white text-xs font-semibold py-3 rounded-2xl hover:bg-[#d2611f] transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <span>Explore Structure</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
