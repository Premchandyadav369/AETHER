'use client';

import React from 'react';
import { Residue } from '../../types/structure';
import { CircleDot, Check, X } from 'lucide-react';

interface ResiduePanelProps {
  residues: Residue[];
  selectedResidueId: string | null;
  onSelectResidue: (id: string | null) => void;
  accentColor?: string;
}

export default function ResiduePanel({
  residues,
  selectedResidueId,
  onSelectResidue,
  accentColor = '#e8702a'
}: ResiduePanelProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-mono tracking-[0.2em] uppercase text-white/50">
            Key Functional Residues
          </h3>
          <p className="text-xs text-white/70 mt-0.5">
            Select a residue to highlight its atomic coordinates and catalytic role
          </p>
        </div>

        {selectedResidueId && (
          <button
            onClick={() => onSelectResidue(null)}
            className="text-[11px] font-mono text-white/60 hover:text-white flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/15 transition-colors"
          >
            <X className="w-3 h-3" />
            <span>Clear selection</span>
          </button>
        )}
      </div>

      <div className="flex flex-col gap-1.5 max-h-[380px] overflow-y-auto pr-1">
        {residues.map((res) => {
          const isSelected = res.id === selectedResidueId;
          return (
            <button
              key={res.id}
              onClick={() => onSelectResidue(isSelected ? null : res.id)}
              className={`w-full text-left p-3 rounded-2xl border transition-all duration-200 flex items-start justify-between gap-3 group cursor-pointer ${
                isSelected
                  ? 'bg-white/10 border-white/30 text-white shadow-md'
                  : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.06] hover:border-white/15 text-white/80'
              }`}
            >
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-white">
                    {res.name}
                  </span>
                  <span className="text-[10px] font-mono text-white/40 uppercase">
                    Chain {res.chain} · Pos {res.number}
                  </span>
                  {res.secondaryStructure && (
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white/5 text-white/50 border border-white/10 uppercase">
                      {res.secondaryStructure}
                    </span>
                  )}
                </div>

                <p className="text-xs text-white/60 font-sans leading-relaxed mt-0.5">
                  {res.role}
                </p>
              </div>

              <div className="shrink-0 mt-1">
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                    isSelected
                      ? 'border-[#e8702a] bg-[#e8702a] text-white'
                      : 'border-white/20 group-hover:border-white/50'
                  }`}
                >
                  {isSelected && <Check className="w-2.5 h-2.5" />}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
