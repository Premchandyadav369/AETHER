'use client';

import React from 'react';
import { ArrowUpRight, ArrowRight, Atom, Sparkles, Layers, ShieldCheck, Database } from 'lucide-react';
import { useCursorSpotlight } from '../../hooks/useCursorSpotlight';
import SpotlightReveal from '../proteus/SpotlightReveal';

interface LandingHeroProps {
  onExplorePlatform: () => void;
  onViewResults: () => void;
  onSelectTarget?: (targetId: string) => void;
}

export default function LandingHero({
  onExplorePlatform,
  onViewResults,
  onSelectTarget
}: LandingHeroProps) {
  const { canvasRef, cursorPos, maskDataUrl, isPointerInside } = useCursorSpotlight();

  return (
    <div className="relative w-full flex flex-col bg-black text-white select-none">
      {/* 1. Main Full-Screen Hero Section (100dvh) */}
      <section
        className="relative w-full overflow-hidden h-screen bg-black"
        style={{ height: '100dvh' }}
        aria-label="AETHER-RAMI V10 OMEGA Hero"
      >
        {/* Hidden Canvas for Soft Spotlight Radial Mask */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 pointer-events-none"
          style={{ display: 'none' }}
          aria-hidden="true"
        />

        {/* Layer 1: Base Protein Structure (z-10) with hero-zoom */}
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10 hero-zoom pointer-events-none"
          style={{
            backgroundImage: "url('/visualizations/protein_gallery.png')"
          }}
        >
          {/* Scientific Vector Backdrop Fallback */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-60">
            <svg viewBox="0 0 1440 900" className="w-full h-full object-contain" fill="none">
              <ellipse cx="720" cy="450" rx="400" ry="280" fill="rgba(30, 41, 59, 0.4)" />
              <path
                d="M480,580 C440,490 520,380 620,360 C720,340 760,420 840,390 C920,360 980,440 920,530 C860,620 740,660 640,630 Z"
                stroke="#475569"
                strokeWidth="24"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Layer 2: 10 Å Binding Pocket & Ligand Spotlight Reveal (z-30) */}
        <SpotlightReveal maskDataUrl={maskDataUrl} image="/visualizations/v10_dashboard.png">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <svg viewBox="0 0 1440 900" className="w-full h-full object-contain opacity-95" fill="none">
              <circle cx="720" cy="450" r="260" fill="rgba(232, 112, 42, 0.2)" />
              <path
                d="M660,420 C640,390 690,360 740,380 C790,400 810,450 780,490 C750,530 670,520 650,480 Z"
                fill="rgba(232, 112, 42, 0.3)"
                stroke="#e8702a"
                strokeWidth="3"
                strokeDasharray="6 3"
              />
              <text x="680" y="400" fill="#e8702a" fontSize="11" fontFamily="monospace" fontWeight="bold">
                10 Å POCKET EXTRACTION · EGNN ATTENTION
              </text>
            </svg>
          </div>
        </SpotlightReveal>

        {/* Layer 3: Atmospheric Depth Overlay (z-40) */}
        <div
          className="absolute inset-0 z-40 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/70"
          aria-hidden="true"
        />

        {/* Layer 4: Main Hero Headline (z-50) */}
        <div className="absolute top-[16%] left-0 right-0 flex flex-col items-center text-center px-5 pointer-events-none z-50">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-mono tracking-[0.25em] text-[#e8702a] uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e8702a] animate-pulse" />
            <span>GEOMETRIC DRUG DISCOVERY FOUNDATION MODEL</span>
          </div>

          <h1 className="text-white leading-[0.95] max-w-5xl">
            <span
              className="block font-playfair italic font-normal text-5xl sm:text-7xl md:text-8xl hero-anim hero-reveal"
              style={{ letterSpacing: '-0.05em', animationDelay: '0.25s' }}
            >
              See the structure.
            </span>
            <span
              className="block font-normal text-5xl sm:text-7xl md:text-8xl -mt-1 hero-anim hero-reveal"
              style={{ letterSpacing: '-0.08em', animationDelay: '0.42s' }}
            >
              Understand the pocket.
            </span>
            <span
              className="block font-playfair italic text-[#e8702a] font-normal text-4xl sm:text-6xl md:text-7xl mt-1 hero-anim hero-reveal"
              style={{ letterSpacing: '-0.04em', animationDelay: '0.58s' }}
            >
              Design the molecule.
            </span>
          </h1>
        </div>

        {/* Layer 5: Bottom-Left Scientific Editorial Description (z-50) */}
        <div
          className="hidden sm:block absolute bottom-16 left-10 md:left-14 max-w-[320px] z-50 hero-anim hero-fade"
          style={{ animationDelay: '0.7s' }}
        >
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans font-normal">
            AETHER-RAMI V10 OMEGA integrates 3D equivariant graph neural networks (EGNN), ESM-2 language modeling, 10 Å pocket extraction, and Bayesian multi-objective optimization for verifiable computational discovery.
          </p>
        </div>

        {/* Layer 5: Bottom-Right Dual CTA (z-50) */}
        <div
          className="absolute bottom-10 sm:bottom-16 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[340px] flex flex-col items-start gap-3.5 z-50 hero-anim hero-fade"
          style={{ animationDelay: '0.85s' }}
        >
          <p className="text-xs text-white/70 leading-relaxed font-sans">
            Explore the end-to-end pipeline, benchmark evidence, 5 reference target models, and SHAP explainability.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 w-full">
            <button
              onClick={onExplorePlatform}
              className="flex-1 min-w-[140px] bg-[#e8702a] hover:bg-[#d2611f] text-white text-xs font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg shadow-[#e8702a]/30 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Explore Platform</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={onViewResults}
              className="flex-1 min-w-[120px] bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium px-5 py-3 rounded-full transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>View Results</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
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

      {/* 2. Hero Scientific Stat Strip (Verified Benchmark Values) */}
      <div className="w-full bg-neutral-950/90 border-y border-white/10 py-6 px-5 md:px-8 z-30">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono tracking-widest text-[#e8702a] uppercase">
              V10 OMEGA BENCHMARK
            </span>
            <span className="text-3xl font-bold text-white mt-1">9</span>
            <span className="text-xs text-white/50 mt-0.5">Classification & Regression Tasks</span>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
              DTI EVALUATION
            </span>
            <span className="text-3xl font-bold text-white mt-1">3</span>
            <span className="text-xs text-white/50 mt-0.5">BindingDTA Kd / Ki / IC50 Tasks</span>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
              POCKET GEOMETRY
            </span>
            <span className="text-3xl font-bold text-white mt-1">10 Å</span>
            <span className="text-xs text-white/50 mt-0.5">Spherical Pocket Extraction Radius</span>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
              PROTEIN EMBEDDING
            </span>
            <span className="text-3xl font-bold text-white mt-1">480d</span>
            <span className="text-xs text-white/50 mt-0.5">ESM-2 Latent Sequence Vectors</span>
          </div>

          <div className="flex flex-col col-span-2 sm:col-span-1 border-t sm:border-t-0 pt-4 sm:pt-0 border-white/10">
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>BEST BENCHMARK ROC-AUC</span>
            </span>
            <span className="text-3xl font-bold text-white mt-1 font-mono">0.8043</span>
            <span className="text-xs text-white/50 mt-0.5">Random Forest (V10 Benchmark)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
