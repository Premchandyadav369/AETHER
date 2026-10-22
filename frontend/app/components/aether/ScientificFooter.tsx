'use client';

import React from 'react';
import { Atom, ExternalLink } from 'lucide-react';
import { AetherNavRoute } from './GlobalHeader';

interface ScientificFooterProps {
  onNavigate: (route: AetherNavRoute) => void;
}

export default function ScientificFooter({ onNavigate }: ScientificFooterProps) {
  return (
    <footer className="w-full border-t border-white/10 bg-neutral-950 py-12 px-5 md:px-8 text-white select-none mt-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-start justify-between gap-10">
        {/* Brand Column */}
        <div className="flex flex-col gap-3 max-w-sm">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#e8702a] via-orange-600 to-neutral-900 border border-white/20 flex items-center justify-center text-white">
              <Atom className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-white text-base font-bold font-sans">
                AETHER-RAMI
              </span>
              <span className="text-[8px] font-mono tracking-[0.2em] text-[#e8702a] uppercase">
                V10 OMEGA
              </span>
            </div>
          </div>

          <p className="text-xs text-white/60 font-sans leading-relaxed">
            Geometric Drug Discovery Foundation Model. An end-to-end computational framework combining equivariant GNNs, ESM-2 language modeling, flow-matching generation, and Pareto MPO.
          </p>

          <p className="text-[11px] font-mono text-white/40 mt-1">
            Computational research platform. Predictions require experimental validation.
          </p>
        </div>

        {/* Links Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs font-mono">
          <div className="flex flex-col gap-2.5">
            <span className="tracking-widest text-[10px] uppercase text-white/40">
              PLATFORM
            </span>
            <button
              onClick={() => onNavigate('platform')}
              className="text-left text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              Pipeline Architecture
            </button>
            <button
              onClick={() => onNavigate('targets')}
              className="text-left text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              Target Explorer
            </button>
            <button
              onClick={() => onNavigate('molecules')}
              className="text-left text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              Molecular Gallery
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="tracking-widest text-[10px] uppercase text-white/40">
              RESEARCH
            </span>
            <button
              onClick={() => onNavigate('results')}
              className="text-left text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              Evidence Wall
            </button>
            <button
              onClick={() => onNavigate('benchmarks')}
              className="text-left text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              Benchmarks
            </button>
            <button
              onClick={() => onNavigate('methodology')}
              className="text-left text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              Methodology
            </button>
            <button
              onClick={() => onNavigate('limitations')}
              className="text-left text-[#e8702a] hover:text-[#d2611f] transition-colors cursor-pointer"
            >
              Limitations
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="tracking-widest text-[10px] uppercase text-white/40">
              RESOURCES
            </span>
            <a
              href="https://www.rcsb.org"
              target="_blank"
              rel="noreferrer"
              className="text-white/70 hover:text-white transition-colors flex items-center gap-1"
            >
              <span>wwPDB</span>
              <ExternalLink className="w-3 h-3 text-white/40" />
            </a>
            <a
              href="https://moleculenet.org"
              target="_blank"
              rel="noreferrer"
              className="text-white/70 hover:text-white transition-colors flex items-center gap-1"
            >
              <span>MoleculeNet</span>
              <ExternalLink className="w-3 h-3 text-white/40" />
            </a>
            <a
              href="https://github.com/facebookresearch/esm"
              target="_blank"
              rel="noreferrer"
              className="text-white/70 hover:text-white transition-colors flex items-center gap-1"
            >
              <span>ESM-2 (FAIR)</span>
              <ExternalLink className="w-3 h-3 text-white/40" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-white/40">
        <span>© 2026 AETHER-RAMI V10 OMEGA. All rights reserved.</span>
        <span>Version 10.0.0-omega · Verified Benchmark Profile</span>
      </div>
    </footer>
  );
}
