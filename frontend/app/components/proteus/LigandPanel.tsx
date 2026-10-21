'use client';

import React from 'react';
import { LigandInfo } from '../../types/structure';
import { FlaskConical, Atom, Info } from 'lucide-react';

interface LigandPanelProps {
  ligandDetails?: LigandInfo;
  onHighlightResidues?: (residueNumbers: number[]) => void;
}

export default function LigandPanel({
  ligandDetails,
  onHighlightResidues
}: LigandPanelProps) {
  if (!ligandDetails) {
    return (
      <div className="py-12 px-6 rounded-2xl bg-white/[0.02] border border-white/5 text-center text-white/50">
        <FlaskConical className="w-8 h-8 text-white/20 mx-auto mb-2" />
        <h4 className="font-medium text-sm text-white/70">No Ligand Bound</h4>
        <p className="text-xs text-white/40 mt-1">
          This structural file represents an uncomplexed (apo) structure or ligand coordinates are unavailable.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-white">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-[#e8702a]/20 text-[#e8702a] border border-[#e8702a]/30">
              {ligandDetails.id}
            </span>
            <span className="text-[10px] font-mono tracking-wider uppercase text-white/40">
              Co-Crystallized Small Molecule
            </span>
          </div>
          <h3 className="font-medium text-base text-white mt-1">
            {ligandDetails.name}
          </h3>
        </div>
      </div>

      {/* Grid of properties */}
      <div className="grid grid-cols-2 gap-3 text-xs font-mono">
        {ligandDetails.formula && (
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <span className="text-[10px] uppercase text-white/40 block">Chemical Formula</span>
            <span className="font-semibold text-white/90 mt-0.5 block">{ligandDetails.formula}</span>
          </div>
        )}

        {ligandDetails.mw && (
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <span className="text-[10px] uppercase text-white/40 block">Molecular Weight</span>
            <span className="font-semibold text-white/90 mt-0.5 block">{ligandDetails.mw}</span>
          </div>
        )}

        {ligandDetails.affinity && (
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <span className="text-[10px] uppercase text-white/40 block">Experimental Affinity</span>
            <span className="font-semibold text-[#e8702a] mt-0.5 block">{ligandDetails.affinity}</span>
          </div>
        )}

        {ligandDetails.bindingSite && (
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <span className="text-[10px] uppercase text-white/40 block">Target Binding Cleft</span>
            <span className="font-semibold text-white/90 mt-0.5 block truncate">{ligandDetails.bindingSite}</span>
          </div>
        )}
      </div>

      {/* Mechanism */}
      {ligandDetails.mechanism && (
        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col gap-1">
          <span className="text-[10px] font-mono tracking-wider uppercase text-white/40">
            Inhibition Mechanism
          </span>
          <p className="text-xs text-white/80 font-sans leading-relaxed">
            {ligandDetails.mechanism}
          </p>
        </div>
      )}

      {/* Interacting Residues */}
      {ligandDetails.interactingResidues.length > 0 && (
        <div className="flex flex-col gap-1.5 pt-1">
          <span className="text-[10px] font-mono tracking-wider uppercase text-white/40">
            Key Interacting Contact Residues
          </span>
          <div className="flex flex-wrap gap-1.5">
            {ligandDetails.interactingResidues.map((resNum) => (
              <span
                key={resNum}
                className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 font-mono text-xs text-white/90 font-medium"
              >
                Residue {resNum}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
