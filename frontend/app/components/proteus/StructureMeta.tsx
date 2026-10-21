'use client';

import React from 'react';
import { ProteinStructure } from '../../types/structure';

interface StructureMetaProps {
  structure: ProteinStructure;
  className?: string;
}

export default function StructureMeta({ structure, className = '' }: StructureMetaProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[9px] tracking-[0.18em] uppercase text-white/50 select-none ${className}`}
      aria-label="Protein Structure Metadata HUD"
    >
      <div className="flex items-center gap-1.5">
        <span className="text-white/30">STRUCTURE</span>
        <span className="font-semibold text-white/90">{structure.id}</span>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="text-white/30">CHAIN</span>
        <span className="font-semibold text-white/90">{structure.chain}</span>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="text-white/30">RESOLUTION</span>
        <span className="font-semibold text-white/90">{structure.resolution}</span>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="text-white/30">METHOD</span>
        <span className="font-semibold text-white/70">{structure.method}</span>
      </div>

      {structure.ligand && (
        <div className="hidden sm:flex items-center gap-1.5">
          <span className="text-white/30">LIGAND</span>
          <span className="font-semibold text-[#e8702a]">{structure.ligand.split(' ')[0]}</span>
        </div>
      )}
    </div>
  );
}
