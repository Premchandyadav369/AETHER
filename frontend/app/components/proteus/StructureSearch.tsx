'use client';

import React from 'react';
import { Search, X, ChevronRight, Atom, Check } from 'lucide-react';
import { ProteinStructure } from '../../types/structure';

interface StructureSearchProps {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filteredStructures: ProteinStructure[];
  selectedStructureId: string;
  onSelectStructure: (id: string) => void;
}

export default function StructureSearch({
  isOpen,
  onClose,
  searchQuery,
  onSearchChange,
  filteredStructures,
  selectedStructureId,
  onSelectStructure
}: StructureSearchProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Structure Search Dialog"
    >
      <div
        className="w-full max-w-2xl bg-neutral-950 border border-white/15 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-3 flex-1">
            <Search className="w-5 h-5 text-[#e8702a]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by PDB ID (e.g. 6LU7, 1M17), protein name, organism, or ligand..."
              className="w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none font-sans"
              autoFocus
            />
          </div>
          <button
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto pr-1">
          {filteredStructures.length === 0 ? (
            <div className="py-12 text-center text-white/50 text-sm">
              <Atom className="w-8 h-8 text-white/20 mx-auto mb-2" />
              <p className="font-medium text-white/70">No structures found</p>
              <p className="text-xs text-white/40 mt-1">Try searching for "6LU7", "EGFR", "KRAS", or "Kinase"</p>
            </div>
          ) : (
            filteredStructures.map((structure) => {
              const isSelected = structure.id === selectedStructureId;
              return (
                <button
                  key={structure.id}
                  onClick={() => {
                    onSelectStructure(structure.id);
                    onClose();
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-start justify-between gap-4 group cursor-pointer ${
                    isSelected
                      ? 'bg-white/10 border-white/30 text-white shadow-lg'
                      : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.06] hover:border-white/15 text-white/80'
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-white/10 text-white border border-white/15">
                        {structure.id}
                      </span>
                      <span className="text-[10px] font-mono text-white/40 uppercase">
                        {structure.resolution} · {structure.method}
                      </span>
                    </div>

                    <h4 className="font-medium text-sm text-white group-hover:text-[#e8702a] transition-colors leading-snug">
                      {structure.title}
                    </h4>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/50 mt-1">
                      <span>{structure.organism.split('(')[0]}</span>
                      {structure.ligand && (
                        <>
                          <span className="text-white/20">•</span>
                          <span className="text-[#e8702a]/80 font-mono text-[11px]">
                            Ligand: {structure.ligand.split('(')[0]}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 mt-1">
                    {isSelected ? (
                      <div className="w-6 h-6 rounded-full bg-[#e8702a] flex items-center justify-center text-white">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    ) : (
                      <ChevronRight className="w-5 h-5 text-white/30 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
