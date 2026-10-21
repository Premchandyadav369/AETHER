'use client';

import React from 'react';
import { ArrowUpRight, Search, Atom, Sparkles, ChevronDown } from 'lucide-react';
import { ProteinStructure, VisualizationMode } from '../../types/structure';
import { useCursorSpotlight } from '../../hooks/useCursorSpotlight';
import SpotlightReveal from './SpotlightReveal';
import StructureMeta from './StructureMeta';

interface ProteinHeroProps {
  structure: ProteinStructure;
  allStructures: ProteinStructure[];
  onSelectStructure: (id: string) => void;
  onOpenSearch: () => void;
  onExploreClick?: () => void;
  className?: string;
}

export default function ProteinHero({
  structure,
  allStructures,
  onSelectStructure,
  onOpenSearch,
  onExploreClick,
  className = ''
}: ProteinHeroProps) {
  const { canvasRef, cursorPos, maskDataUrl, isPointerInside, isTouchDevice } = useCursorSpotlight();

  const handleExplore = () => {
    if (onExploreClick) {
      onExploreClick();
    } else {
      const el = document.getElementById('explorer');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="hero"
      className={`relative w-full overflow-hidden h-screen bg-black select-none ${className}`}
      style={{ height: '100dvh' }}
      aria-label="PROTEUS Protein Structure Hero"
    >
      {/* Hidden Canvas for GPU-Accelerated Spotlight Mask Generation */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ display: 'none' }}
        aria-hidden="true"
      />

      {/* Layer 1: Base Protein Structure (z-10) with subtle hero-zoom */}
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10 hero-zoom pointer-events-none"
        style={{
          backgroundImage: structure.visualization.baseImage ? `url(${structure.visualization.baseImage})` : undefined
        }}
      >
        {/* Real-time Scientific Structural Vector Backdrop */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <svg
            viewBox="0 0 1440 900"
            className="w-full h-full object-contain opacity-75 scale-105"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="baseGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1e293b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="backboneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="40%" stopColor="#64748b" />
                <stop offset="80%" stopColor="#334155" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
            </defs>

            {/* Deep Ambient Protein Density Cloud */}
            <ellipse cx="740" cy="460" rx="420" ry="320" fill="url(#baseGlow)" />

            {/* C-Alpha Backbone Curves & Ribbon Splines */}
            <path
              d="M480,580 C440,490 520,380 620,360 C720,340 760,420 840,390 C920,360 980,440 920,530 C860,620 740,660 640,630 Z"
              stroke="url(#backboneGrad)"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="opacity-60"
            />

            {/* Secondary Beta-Sheet Pleats */}
            <path d="M580,420 L660,450 L640,510 L560,480 Z" fill="#94a3b8" fillOpacity="0.3" stroke="#334155" strokeWidth="2" />
            <path d="M680,410 L760,440 L740,500 L660,470 Z" fill="#94a3b8" fillOpacity="0.35" stroke="#334155" strokeWidth="2" />
            <path d="M780,400 L860,430 L840,490 L760,460 Z" fill="#94a3b8" fillOpacity="0.3" stroke="#334155" strokeWidth="2" />

            {/* Connecting Flexible Loop Network */}
            <path
              d="M520,520 Q560,340 680,310 T840,340 T960,480 T820,620 T620,600 Z"
              stroke="#64748b"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="14 6"
              className="opacity-50"
            />
          </svg>
        </div>
      </div>

      {/* Layer 2: Protein Detail Spotlight Reveal Layer (z-30) */}
      <SpotlightReveal maskDataUrl={maskDataUrl} image={structure.visualization.revealImage}>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <svg
            viewBox="0 0 1440 900"
            className="w-full h-full object-contain opacity-95 scale-105"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="revealHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={structure.visualization.accentColor} stopOpacity="0.3" />
                <stop offset="70%" stopColor={structure.visualization.accentColor} stopOpacity="0.05" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="pocketEnvelope" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={structure.visualization.accentColor} />
                <stop offset="100%" stopColor="#FFFFFF" />
              </linearGradient>
            </defs>

            {/* Enhanced Active-Site Glowing Envelope */}
            <circle cx="720" cy="460" r="280" fill="url(#revealHalo)" />

            {/* High-Resolution Illuminated Backbone */}
            <path
              d="M480,580 C440,490 520,380 620,360 C720,340 760,420 840,390 C920,360 980,440 920,530 C860,620 740,660 640,630 Z"
              stroke="#cbd5e1"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="opacity-90"
            />

            {/* Catalytic Active-Site Binding Cavity */}
            <path
              d="M660,420 C640,390 690,360 740,380 C790,400 810,450 780,490 C750,530 670,520 650,480 Z"
              fill="url(#pocketEnvelope)"
              fillOpacity="0.25"
              stroke={structure.visualization.accentColor}
              strokeWidth="3"
              strokeDasharray="6 3"
            />

            {/* Bound Drug Ligand & Catalytic Residues */}
            <g className="filter drop-shadow-[0_0_12px_rgba(232,112,42,0.6)]">
              <line x1="680" y1="440" x2="710" y2="425" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <line x1="710" y1="425" x2="750" y2="435" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="750" y1="435" x2="770" y2="475" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <line x1="750" y1="435" x2="785" y2="415" stroke={structure.visualization.accentColor} strokeWidth="2.5" strokeLinecap="round" />
              <line x1="710" y1="425" x2="700" y2="390" stroke={structure.visualization.accentColor} strokeWidth="2.5" strokeLinecap="round" />

              <circle cx="680" cy="440" r="8" fill={structure.visualization.accentColor} stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="710" cy="425" r="7" fill="#FFFFFF" stroke={structure.visualization.accentColor} strokeWidth="2" />
              <circle cx="750" cy="435" r="9" fill={structure.visualization.accentColor} stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="770" cy="475" r="7" fill="#fdba74" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="785" cy="415" r="6" fill="#38bdf8" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="700" cy="390" r="6" fill="#ef4444" stroke="#FFFFFF" strokeWidth="2" />

              {/* Dynamic Residue Labels from Active Structure */}
              {structure.residues.slice(0, 3).map((r, i) => (
                <text
                  key={r.id}
                  x={650 + i * 55}
                  y={445 + (i % 2 === 0 ? 50 : -45)}
                  fill="#FFFFFF"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {r.name}
                </text>
              ))}
            </g>
          </svg>
        </div>
      </SpotlightReveal>

      {/* Layer 3: Subtle Atmospheric Vignette Overlay (z-40) */}
      <div
        className="absolute inset-0 z-40 pointer-events-none bg-gradient-to-b from-black/30 via-transparent to-black/50"
        aria-hidden="true"
      />

      {/* Micro-Labels: Accurate Structural Annotations (z-50) */}
      <div className="hidden lg:block absolute top-[28%] left-14 z-50 pointer-events-none font-mono text-[9px] tracking-[0.2em] text-white/30 uppercase">
        <span>PDB {structure.id}</span>
        <span className="block text-white/20 mt-0.5">CHAIN {structure.chain} · {structure.resolution}</span>
      </div>

      <div className="hidden lg:block absolute top-[36%] right-16 z-50 pointer-events-none font-mono text-[9px] tracking-[0.2em] text-white/30 uppercase text-right">
        <span>ACTIVE SITE</span>
        <span className="block text-[#e8702a]/80 mt-0.5">{structure.visualization.revealLabel}</span>
      </div>

      {/* Layer 4: Main Hero Heading (z-50) */}
      <div className="absolute top-[14%] left-0 right-0 flex flex-col items-center text-center px-5 pointer-events-none z-50">
        <h1 className="text-white leading-[0.95] max-w-5xl">
          <span
            className="block font-playfair italic font-normal text-5xl sm:text-7xl md:text-8xl hero-anim hero-reveal"
            style={{
              letterSpacing: '-0.05em',
              animationDelay: '0.25s'
            }}
          >
            See what binds
          </span>
          <span
            className="block font-normal text-5xl sm:text-7xl md:text-8xl -mt-1 hero-anim hero-reveal"
            style={{
              letterSpacing: '-0.08em',
              animationDelay: '0.42s'
            }}
          >
            beneath the structure
          </span>
        </h1>
      </div>

      {/* Layer 5: Bottom-Left Scientific Editorial Description (z-50) */}
      <div
        className="hidden sm:block absolute bottom-14 left-10 md:left-14 max-w-[280px] z-50 hero-anim hero-fade"
        style={{ animationDelay: '0.7s' }}
      >
        <p className="text-sm text-white/80 leading-relaxed font-sans font-normal">
          Every protein fold encodes a molecular story — from conserved residues and catalytic domains to the pockets where ligands bind and function begins.
        </p>
      </div>

      {/* Layer 5: Bottom-Right CTA & Supporting Copy (z-50) */}
      <div
        className="absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[280px] flex flex-col items-start gap-4 sm:gap-5 z-50 hero-anim hero-fade"
        style={{ animationDelay: '0.85s' }}
      >
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans font-normal">
          Inspect domains, residues, binding pockets, ligands, mutations, and molecular interactions directly inside the structure.
        </p>

        <button
          onClick={handleExplore}
          className="w-full sm:w-auto bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-all duration-300 hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30 flex items-center justify-center gap-2 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8702a]"
        >
          <span>Explore Structure</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>

      {/* Layer 5: Reusable Scientific Metadata HUD (Bottom Center z-50) */}
      <div
        className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 hero-anim hero-fade pointer-events-auto"
        style={{ animationDelay: '0.95s' }}
      >
        <div className="flex items-center gap-3 bg-black/70 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10 shadow-2xl">
          <StructureMeta structure={structure} />

          {/* Quick Structure Preset Selector */}
          <div className="hidden sm:flex items-center gap-1 border-l border-white/15 pl-3">
            {allStructures.map((st) => (
              <button
                key={st.id}
                onClick={() => onSelectStructure(st.id)}
                className={`px-2 py-0.5 rounded text-[9px] font-mono transition-colors cursor-pointer ${
                  structure.id === st.id
                    ? 'bg-[#e8702a] text-white font-bold'
                    : 'text-white/40 hover:text-white hover:bg-white/10'
                }`}
                title={`${st.id}: ${st.title}`}
              >
                {st.id}
              </button>
            ))}

            <button
              onClick={onOpenSearch}
              className="p-1 rounded text-white/40 hover:text-white hover:bg-white/10 transition-colors ml-1"
              title="Search all structures"
              aria-label="Search all structures"
            >
              <Search className="w-3 h-3 text-[#e8702a]" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Center Cursor Indicator */}
      {cursorPos.x > -100 && cursorPos.y > -100 && (
        <div
          className="absolute pointer-events-none z-40 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 hidden md:block"
          style={{
            left: `${cursorPos.x}px`,
            top: `${cursorPos.y}px`,
            opacity: isPointerInside ? 0.4 : 0
          }}
          aria-hidden="true"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
        </div>
      )}
    </section>
  );
}
