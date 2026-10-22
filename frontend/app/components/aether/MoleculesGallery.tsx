'use client';

import React, { useState } from 'react';
import { TargetItem, TARGETS_DATA } from '../../data/aetherV10Data';
import { FlaskConical, Atom, Copy, Check, Filter, Sparkles, X, Layers, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface MoleculesGalleryProps {
  initialTab?: 'repurposing' | 'generation' | 'ranking' | 'filters';
  onNavigateToTarget: (targetId: string) => void;
}

export default function MoleculesGallery({
  initialTab = 'generation',
  onNavigateToTarget
}: MoleculesGalleryProps) {
  const [activeTab, setActiveTab] = useState<'repurposing' | 'generation' | 'ranking' | 'filters'>(initialTab);
  const [selectedTargetFilter, setSelectedTargetFilter] = useState<string>('all');
  const [selectedMolecule, setSelectedMolecule] = useState<any | null>(null);
  const [copiedSmiles, setCopiedSmiles] = useState<string | null>(null);

  const filteredTargets = selectedTargetFilter === 'all'
    ? TARGETS_DATA
    : TARGETS_DATA.filter((t) => t.id === selectedTargetFilter);

  const handleCopy = (smiles: string) => {
    navigator.clipboard.writeText(smiles);
    setCopiedSmiles(smiles);
    setTimeout(() => setCopiedSmiles(null), 2000);
  };

  return (
    <div className="w-full flex flex-col gap-8 text-white select-none">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e8702a] uppercase mb-2">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Molecular Intelligence & Generation</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal font-sans tracking-tight text-white">
            Candidate Molecules & Chemistry Profiling
          </h2>
          <p className="text-sm text-white/60 font-sans mt-1">
            Target-conditioned de novo candidates, FAISS drug repurposing leads, and Pareto multi-objective desirability.
          </p>
        </div>

        {/* Sub-Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-white/5 rounded-2xl border border-white/10 text-xs font-mono">
          <button
            onClick={() => setActiveTab('generation')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'generation' ? 'bg-[#e8702a] text-white font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            De Novo Generation
          </button>
          <button
            onClick={() => setActiveTab('repurposing')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'repurposing' ? 'bg-[#e8702a] text-white font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Drug Repurposing
          </button>
          <button
            onClick={() => setActiveTab('ranking')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'ranking' ? 'bg-[#e8702a] text-white font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Bayesian MPO
          </button>
          <button
            onClick={() => setActiveTab('filters')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'filters' ? 'bg-[#e8702a] text-white font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            PAINS & SA Proxy
          </button>
        </div>
      </div>

      {/* Target Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-mono">
        <span className="text-white/40 uppercase text-[10px] mr-1">Filter Target:</span>
        <button
          onClick={() => setSelectedTargetFilter('all')}
          className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
            selectedTargetFilter === 'all' ? 'bg-white text-gray-950 font-bold' : 'bg-white/5 text-white/60 hover:text-white'
          }`}
        >
          All (5)
        </button>
        {TARGETS_DATA.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelectedTargetFilter(t.id)}
            className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
              selectedTargetFilter === t.id ? 'bg-[#e8702a] text-white font-bold' : 'bg-white/5 text-white/60 hover:text-white'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      {/* 1. DE NOVO GENERATION TAB */}
      {activeTab === 'generation' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTargets.map((target) => (
            <div
              key={target.id}
              onClick={() => setSelectedMolecule({ type: 'denovo', target, data: target.deNovoCandidate })}
              className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between gap-4 cursor-pointer group shadow-lg"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-sm text-[#e8702a]">
                    Target: {target.name} ({target.pdbId})
                  </span>
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-emerald-400/20 text-emerald-400 border border-emerald-400/30 uppercase">
                    De Novo Lead
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-white/80 break-all">
                  {target.deNovoCandidate.smiles}
                </div>

                <p className="text-xs text-white/60 font-sans leading-relaxed mt-1">
                  {target.deNovoCandidate.transformationRationale}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-mono">
                <div>
                  <span className="text-white/40 text-[10px] block">EGNN BINDING</span>
                  <span className="font-bold text-[#e8702a]">{target.deNovoCandidate.egnnBindingProbability}</span>
                </div>
                <div>
                  <span className="text-white/40 text-[10px] block">DESIRABILITY</span>
                  <span className="font-bold text-emerald-400">{target.deNovoCandidate.desirability}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy(target.deNovoCandidate.smiles);
                  }}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                  title="Copy SMILES"
                >
                  {copiedSmiles === target.deNovoCandidate.smiles ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. DRUG REPURPOSING TAB */}
      {activeTab === 'repurposing' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTargets.map((target) => (
            <div
              key={target.id}
              onClick={() => setSelectedMolecule({ type: 'repurposing', target, data: target.repurposingCandidate })}
              className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between gap-4 cursor-pointer group shadow-lg"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-sm text-[#e8702a]">
                    Target: {target.name} ({target.pdbId})
                  </span>
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-cyan-400/20 text-cyan-400 border border-cyan-400/30 uppercase">
                    FAISS Hit
                  </span>
                </div>

                <span className="text-xs text-white/50 font-sans">
                  Source: <strong className="text-white">{target.repurposingCandidate.sourceMolecule}</strong>
                </span>

                <div className="p-3 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-white/80 break-all">
                  {target.repurposingCandidate.smiles}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-mono">
                <div>
                  <span className="text-white/40 text-[10px] block">SIMILARITY</span>
                  <span className="font-bold text-white">{target.repurposingCandidate.similarity}</span>
                </div>
                <div>
                  <span className="text-white/40 text-[10px] block">ADMET</span>
                  <span className="font-bold text-white">{target.repurposingCandidate.admetScore}</span>
                </div>
                <div>
                  <span className="text-white/40 text-[10px] block">DESIRABILITY</span>
                  <span className="font-bold text-emerald-400">{target.repurposingCandidate.desirability}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. MULTI-OBJECTIVE RANKING (MPO) TAB */}
      {activeTab === 'ranking' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white/[0.02] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h3 className="text-2xl font-medium text-white">
              Bayesian Multi-Parameter Optimization (MPO)
            </h3>
            <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed font-normal">
              Candidate ranking leverages Pareto desirability functions combining predicted target binding probability, QED drug-likeness, synthetic accessibility (SA heuristic), physics-informed scoring, and ADMET toxicity avoidance.
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2">
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-white/40 uppercase block">1. Potency / Binding</span>
                <span className="text-white/80 mt-1 block">EGNN cross-attention score</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-white/40 uppercase block">2. Drug-likeness</span>
                <span className="text-white/80 mt-1 block">Bickerton QED score [0, 1]</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-white/40 uppercase block">3. Synthesizability</span>
                <span className="text-white/80 mt-1 block">SA score (Heuristic proxy)</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-white/40 uppercase block">4. PAINS Filter</span>
                <span className="text-white/80 mt-1 block">Substructure alert penalty</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-3">
            <span className="text-xs font-mono tracking-wider uppercase text-white/50">
              Target Candidate MPO Desirability Leaderboard
            </span>
            <div className="flex flex-col gap-2">
              {TARGETS_DATA.map((t) => (
                <div
                  key={t.id}
                  className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-between font-mono text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{t.name} Lead</span>
                    <span className="text-[10px] text-white/40">({t.pdbId})</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-white/50 text-[11px]">Binding: {t.deNovoCandidate.egnnBindingProbability}</span>
                    <span className="font-bold text-emerald-400">D = {t.deNovoCandidate.desirability}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. PAINS & SA PROXY FILTERS TAB */}
      {activeTab === 'filters' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col gap-3">
            <span className="text-xs font-mono tracking-widest text-[#e8702a] uppercase">
              PAINS FILTER
            </span>
            <h3 className="text-xl font-medium text-white">Pan-Assay Interference Compound Alerts</h3>
            <p className="text-xs text-white/70 font-sans leading-relaxed">
              Automated RDKit structural alert checks identify reactive electrophiles, covalent quinones, rhodanine scaffolds, and promiscuous aggregator moieties before ranking.
            </p>
            <div className="p-3.5 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-emerald-400">
              Status: PAINS = True (Active in V10 Pipeline)
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col gap-3">
            <span className="text-xs font-mono tracking-widest text-amber-400 uppercase">
              SA SCORE (HEURISTIC PROXY)
            </span>
            <h3 className="text-xl font-medium text-white">Synthetic Accessibility Approximation</h3>
            <p className="text-xs text-white/70 font-sans leading-relaxed">
              The SA score calculates molecular fragment complexity and ring strain penalties on a 1.0 to 10.0 scale.
              <strong className="text-amber-300 block mt-1">Note: This is an empirical heuristic proxy and not a validated wet-lab route synthesis planner.</strong>
            </p>
            <div className="p-3.5 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-amber-400">
              Status: SA-Score = Heuristic Proxy (Explicitly Reported)
            </div>
          </div>
        </div>
      )}

      {/* Molecule Detail Drawer Modal */}
      {selectedMolecule && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedMolecule(null)}
        >
          <div
            className="w-full max-w-xl bg-neutral-950 border border-white/15 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono tracking-wider uppercase text-white/40">
                  {selectedMolecule.type === 'denovo' ? 'De Novo Computational Candidate' : 'FAISS Repurposed Candidate'}
                </span>
                <h4 className="font-bold text-lg text-white">
                  Target: {selectedMolecule.target.name} ({selectedMolecule.target.pdbId})
                </h4>
              </div>
              <button
                onClick={() => setSelectedMolecule(null)}
                className="p-1.5 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-mono uppercase text-white/40">SMILES Representation</span>
              <div className="p-3 rounded-2xl bg-black/70 border border-white/10 font-mono text-xs text-white/90 break-all flex items-start justify-between gap-2">
                <span>{selectedMolecule.data.smiles}</span>
                <button
                  onClick={() => handleCopy(selectedMolecule.data.smiles)}
                  className="p-1 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors shrink-0"
                >
                  {copiedSmiles === selectedMolecule.data.smiles ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] text-white/40 block">TARGET</span>
                <span className="font-bold text-white mt-0.5 block">{selectedMolecule.target.name}</span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="text-[10px] text-white/40 block">DESIRABILITY</span>
                <span className="font-bold text-emerald-400 mt-0.5 block">{selectedMolecule.data.desirability}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={() => {
                  setSelectedMolecule(null);
                  onNavigateToTarget(selectedMolecule.target.id);
                }}
                className="w-full py-2.5 rounded-xl bg-[#e8702a] hover:bg-[#d2611f] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Inspect Target Pocket & Hotspots</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
