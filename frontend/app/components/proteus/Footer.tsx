'use client';

import React from 'react';
import { Atom, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigateSection?: (sectionId: string) => void;
  onOpenSearch?: () => void;
}

export default function Footer({ onNavigateSection, onOpenSearch }: FooterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full border-t border-white/10 bg-black py-14 px-5 md:px-8 text-white select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-start justify-between gap-10">
        {/* Brand Column */}
        <div className="flex flex-col gap-3 max-w-sm">
          <div className="flex items-center gap-3">
            <svg
              width="24"
              height="24"
              viewBox="0 0 256 256"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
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
            </svg>
            <span className="text-xl font-playfair italic font-medium tracking-tight">
              PROTEUS
            </span>
          </div>

          <p className="text-xs text-white/60 font-sans leading-relaxed">
            Structural biology exploration. Inspect protein architecture, catalytic binding pockets, and ligand interactions with atomic resolution.
          </p>

          <span className="text-[10px] font-mono text-white/30 mt-1">
            Data sourced from Worldwide Protein Data Bank (wwPDB) and RCSB PDB records.
          </span>
        </div>

        {/* Links Column */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
          <div className="flex flex-col gap-2.5">
            <span className="font-mono tracking-widest text-[10px] uppercase text-white/40">
              EXPLORATION
            </span>
            <button
              onClick={() => scrollTo('hero')}
              className="text-left text-white/70 hover:text-white transition-colors"
            >
              Hero Lens
            </button>
            <button
              onClick={() => scrollTo('explorer')}
              className="text-left text-white/70 hover:text-white transition-colors"
            >
              Structure Explorer
            </button>
            <button
              onClick={onOpenSearch}
              className="text-left text-[#e8702a] hover:text-[#d2611f] transition-colors"
            >
              Search PDB Catalog
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-mono tracking-widest text-[10px] uppercase text-white/40">
              ANALYSIS
            </span>
            <span className="text-white/50">Residue Mapping</span>
            <span className="text-white/50">Active-Site Cleft</span>
            <span className="text-white/50">Ligand Interactions</span>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-mono tracking-widest text-[10px] uppercase text-white/40">
              COMMUNITY
            </span>
            <a
              href="https://www.rcsb.org"
              target="_blank"
              rel="noreferrer"
              className="text-white/70 hover:text-white transition-colors flex items-center gap-1"
            >
              <span>RCSB PDB</span>
              <ExternalLink className="w-3 h-3 text-white/40" />
            </a>
            <a
              href="https://www.uniprot.org"
              target="_blank"
              rel="noreferrer"
              className="text-white/70 hover:text-white transition-colors flex items-center gap-1"
            >
              <span>UniProtKB</span>
              <ExternalLink className="w-3 h-3 text-white/40" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-white/40">
        <span>© 2026 PROTEUS Structural Biology Platform. All rights reserved.</span>
        <span>Version 10.0.0 · Publication Grade</span>
      </div>
    </footer>
  );
}
