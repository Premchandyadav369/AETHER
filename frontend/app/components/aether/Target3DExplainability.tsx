'use client';

import React, { useState } from 'react';
import { TargetItem, TARGETS_DATA } from '../../data/aetherV10Data';
import { Atom, Eye, Sparkles, Layers, ArrowLeft, Check, Copy, ExternalLink, Info } from 'lucide-react';

interface Target3DExplainabilityProps {
  initialTargetId?: string;
  onBackToTargets: () => void;
}

export default function Target3DExplainability({
  initialTargetId = 'egfr',
  onBackToTargets
}: Target3DExplainabilityProps) {
  const [selectedTargetId, setSelectedTargetId] = useState<string>(initialTargetId);
  const [showHotspots, setShowHotspots] = useState<boolean>(true);
  const [showLigand, setShowLigand] = useState<boolean>(true);
  const [showPocket, setShowPocket] = useState<boolean>(true);
  const [selectedResidue, setSelectedResidue] = useState<number | null>(null);
  const [copiedSmiles, setCopiedSmiles] = useState<boolean>(false);

  const currentTarget = TARGETS_DATA.find((t) => t.id === selectedTargetId) || TARGETS_DATA[0];

  const handleCopySmiles = (smiles: string) => {
    navigator.clipboard.writeText(smiles);
    setCopiedSmiles(true);
    setTimeout(() => setCopiedSmiles(false), 2000);
  };

  return (
    <div className="w-full flex flex-col gap-8 text-white select-none">
      {/* Navigation Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToTargets}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
            title="Back to Target Explorer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold font-sans text-white">
                3D Binding-Pocket Explainability
              </h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#e8702a]/20 text-[#e8702a] border border-[#e8702a]/30">
                EGNN Cross-Attention
              </span>
            </div>
            <p className="text-xs text-white/60 font-sans mt-0.5">
              {currentTarget.name} (wwPDB {currentTarget.pdbId}) · Attention weights mapped to 3D atomic coordinates
            </p>
          </div>
        </div>

        {/* Target Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-white/5 rounded-2xl border border-white/10">
          {TARGETS_DATA.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setSelectedTargetId(t.id);
                setSelectedResidue(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                t.id === selectedTargetId
                  ? 'bg-white text-gray-950 font-bold shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main 3D Canvas & Analytical Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 3D Viewport (~65% Width) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white/[0.02] border border-white/10 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="text-white/40 uppercase text-[10px]">Layers:</span>
              <button
                onClick={() => setShowHotspots(!showHotspots)}
                className={`px-3 py-1 rounded-xl transition-all cursor-pointer ${
                  showHotspots
                    ? 'bg-[#e8702a] text-white font-bold'
                    : 'bg-white/5 text-white/50 hover:text-white'
                }`}
              >
                Hotspots ({currentTarget.topHotspots.length})
              </button>
              <button
                onClick={() => setShowLigand(!showLigand)}
                className={`px-3 py-1 rounded-xl transition-all cursor-pointer ${
                  showLigand
                    ? 'bg-amber-400 text-gray-950 font-bold'
                    : 'bg-white/5 text-white/50 hover:text-white'
                }`}
              >
                Ligand
              </button>
              <button
                onClick={() => setShowPocket(!showPocket)}
                className={`px-3 py-1 rounded-xl transition-all cursor-pointer ${
                  showPocket
                    ? 'bg-white text-gray-950 font-bold'
                    : 'bg-white/5 text-white/50 hover:text-white'
                }`}
              >
                10 Å Pocket
              </button>
            </div>

            <span className="text-[10px] text-white/40 hidden sm:block">
              Orange: Hotspots · Yellow: Ligand
            </span>
          </div>

          {/* Interactive 3D Iframe Viewport */}
          <div className="relative w-full aspect-[16/10] rounded-3xl bg-neutral-950 border border-white/15 overflow-hidden shadow-2xl flex items-center justify-center">
            {currentTarget.htmlPath ? (
              <iframe
                src={currentTarget.htmlPath}
                title={`${currentTarget.name} 3D Binding Pocket`}
                className="w-full h-full border-0"
                sandbox="allow-scripts allow-same-origin"
              />
            ) : (
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={currentTarget.imagePath}
                  alt={`${currentTarget.name} Complex`}
                  className="w-full h-full object-contain p-4"
                />
              </div>
            )}

            <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{currentTarget.name} · PDB {currentTarget.pdbId}</span>
              {selectedResidue && (
                <>
                  <span className="text-white/30">|</span>
                  <span className="text-[#e8702a] font-bold">Residue {selectedResidue} highlighted</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Analytical Panel (~35% Width) */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Target Model Output Card */}
          <div className="p-5 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-wider uppercase text-white/40">
                Model Predictions
              </span>
              <span className="text-[9px] font-mono text-[#e8702a] uppercase">V10 Output</span>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono text-xs">
              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-white/40 block">EGNN BINDING</span>
                <span className="font-bold text-[#e8702a] text-base mt-0.5 block">
                  {currentTarget.bindingProbability}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-white/40 block">DESIRABILITY</span>
                <span className="font-bold text-emerald-400 text-base mt-0.5 block">
                  {currentTarget.desirability}
                </span>
              </div>
            </div>

            {/* Top Attention Residues Table */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono tracking-wider uppercase text-white/50">
                Top Cross-Attention Hotspots
              </span>
              <div className="grid grid-cols-4 gap-1.5 font-mono text-xs">
                {currentTarget.topHotspots.map((res, i) => {
                  const isSelected = selectedResidue === res;
                  return (
                    <button
                      key={res}
                      onClick={() => setSelectedResidue(isSelected ? null : res)}
                      className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#e8702a] text-white font-bold border-[#e8702a]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/80'
                      }`}
                    >
                      <span className="text-[9px] text-white/40 block">#{i + 1}</span>
                      <span>{res}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Generated De Novo Candidate Card */}
          <div className="p-5 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-wider uppercase text-white/40">
                De Novo Lead Candidate
              </span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                Flow-Matching Lead
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-white/90 break-all flex items-start justify-between gap-2">
              <span className="font-sans text-[11px] leading-relaxed">{currentTarget.deNovoCandidate.smiles}</span>
              <button
                onClick={() => handleCopySmiles(currentTarget.deNovoCandidate.smiles)}
                className="p-1 rounded hover:bg-white/10 text-white/50 hover:text-white transition-colors shrink-0"
                title="Copy SMILES"
              >
                {copiedSmiles ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <p className="text-xs text-white/60 font-sans leading-relaxed">
              {currentTarget.deNovoCandidate.transformationRationale}
            </p>

            <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-white/10 text-white/50">
              <span>EGNN Binding: <strong className="text-[#e8702a]">{currentTarget.deNovoCandidate.egnnBindingProbability}</strong></span>
              <span>Desirability: <strong className="text-emerald-400">{currentTarget.deNovoCandidate.desirability}</strong></span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-start gap-2.5 text-xs text-white/50 font-sans leading-relaxed">
            <Info className="w-4 h-4 text-[#e8702a] shrink-0 mt-0.5" />
            <span>
              Values represent computational outputs from the V10 OMEGA model pipeline and are not experimental in vitro measurements.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
