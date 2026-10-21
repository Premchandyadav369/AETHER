'use client';

import React from 'react';
import { ProteinStructure, ProteinDomain } from '../../types/structure';
import { Layers, Dna, Activity, ShieldCheck, Info } from 'lucide-react';

interface AnalysisPanelProps {
  structure: ProteinStructure;
  selectedDomainId: string | null;
  onSelectDomain: (id: string | null) => void;
}

export default function AnalysisPanel({
  structure,
  selectedDomainId,
  onSelectDomain
}: AnalysisPanelProps) {
  return (
    <div className="flex flex-col gap-5 text-white">
      {/* Structural Composition Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-wider uppercase text-white/40">
            Chain Length
          </span>
          <span className="text-lg font-bold text-white mt-1">
            {structure.lengthAa} <span className="text-xs font-normal text-white/50">AA</span>
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-wider uppercase text-white/40">
            Molecular Mass
          </span>
          <span className="text-lg font-bold text-white mt-1">
            {structure.mwKda} <span className="text-xs font-normal text-white/50">kDa</span>
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-wider uppercase text-white/40">
            Crystallographic Chain
          </span>
          <span className="text-lg font-bold text-white mt-1">
            Chain {structure.chain}
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-wider uppercase text-white/40">
            Diffraction Resolution
          </span>
          <span className="text-lg font-bold text-[#e8702a] mt-1">
            {structure.resolution}
          </span>
        </div>
      </div>

      {/* Domain Architecture */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#e8702a]" />
          <h3 className="text-xs font-mono tracking-[0.2em] uppercase text-white/50">
            Domain Organization & Boundaries
          </h3>
        </div>

        {structure.domains.length === 0 ? (
          <p className="text-xs text-white/40 italic p-3 rounded-xl bg-white/[0.02]">
            Domain annotations unavailable for this structure.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {structure.domains.map((domain) => {
              const isSelected = domain.id === selectedDomainId;
              return (
                <button
                  key={domain.id}
                  onClick={() => onSelectDomain(isSelected ? null : domain.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 flex flex-col gap-1 cursor-pointer ${
                    isSelected
                      ? 'bg-white/10 border-white/30 text-white shadow-md'
                      : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.06] hover:border-white/15 text-white/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm text-white">
                      {domain.name}
                    </span>
                    <span className="font-mono text-xs text-[#e8702a] px-2 py-0.5 rounded bg-white/5 border border-white/10">
                      Residues {domain.startResidue}–{domain.endResidue}
                    </span>
                  </div>
                  <p className="text-xs text-white/60 font-sans leading-relaxed mt-0.5">
                    {domain.function}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Structural Biology Summary Note */}
      <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex items-start gap-3">
        <Info className="w-4 h-4 text-white/40 shrink-0 mt-0.5" />
        <div className="text-xs text-white/60 font-sans leading-relaxed">
          <strong className="text-white/80 block font-medium">Experimental Data Integrity</strong>
          All atomic coordinates, resolution metrics, and residue numbers correspond directly to verified Worldwide Protein Data Bank (wwPDB) deposition records.
        </div>
      </div>
    </div>
  );
}
