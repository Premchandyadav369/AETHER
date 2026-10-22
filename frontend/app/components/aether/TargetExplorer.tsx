'use client';

import React, { useState } from 'react';
import { TargetItem, TARGETS_DATA } from '../../data/aetherV10Data';
import { Atom, ArrowUpRight, ChevronRight, Layers, Sparkles, Filter, ArrowUpDown } from 'lucide-react';

interface TargetExplorerProps {
  onSelectTarget: (targetId: string) => void;
  onOpenExplainability: (targetId: string) => void;
}

type SortField = 'name' | 'pdbId' | 'residuesCount' | 'pocketResiduesCount' | 'bindingProbability' | 'desirability';

export default function TargetExplorer({
  onSelectTarget,
  onOpenExplainability
}: TargetExplorerProps) {
  const [selectedTargetId, setSelectedTargetId] = useState<string>('egfr');
  const [sortField, setSortField] = useState<SortField>('bindingProbability');
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  const selectedTarget = TARGETS_DATA.find((t) => t.id === selectedTargetId) || TARGETS_DATA[0];

  const sortedTargets = [...TARGETS_DATA].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];
    if (typeof valA === 'string') {
      return sortAsc ? (valA as string).localeCompare(valB as string) : (valB as string).localeCompare(valA as string);
    }
    return sortAsc ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
  });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-10 text-white select-none">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e8702a] uppercase mb-2">
            <Atom className="w-3.5 h-3.5" />
            <span>Target Intelligence Gallery</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal font-sans tracking-tight text-white">
            Five Curated Reference Targets
          </h2>
          <p className="text-sm text-white/60 font-sans mt-1">
            Verified wwPDB structures with 10 Å spherical pocket extraction, catalytic hotspots, and de novo candidates.
          </p>
        </div>

        <button
          onClick={() => onOpenExplainability(selectedTarget.id)}
          className="px-5 py-2.5 rounded-full bg-[#e8702a] hover:bg-[#d2611f] text-xs font-semibold text-white transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
        >
          <span>Open 3D Explainability ({selectedTarget.name})</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Target Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {TARGETS_DATA.map((target) => {
          const isSelected = target.id === selectedTargetId;
          return (
            <button
              key={target.id}
              onClick={() => setSelectedTargetId(target.id)}
              className={`p-5 rounded-3xl border text-left transition-all duration-200 flex flex-col justify-between gap-4 group cursor-pointer ${
                isSelected
                  ? 'bg-white/10 border-white/30 text-white shadow-xl ring-1 ring-[#e8702a]/50'
                  : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.06] hover:border-white/15 text-white/80'
              }`}
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-lg text-white group-hover:text-[#e8702a] transition-colors">
                    {target.name}
                  </span>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-white/10 text-white/70 border border-white/10">
                    {target.pdbId}
                  </span>
                </div>

                <span className="text-xs text-white/60 line-clamp-1">{target.proteinClass}</span>
                <span className="text-[11px] font-mono text-white/40">{target.residuesCount} AA · {target.pocketResiduesCount} Pocket Residues</span>
              </div>

              <div className="flex flex-col gap-1 pt-3 border-t border-white/10 text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-white/40">Binding Prob</span>
                  <span className="text-[#e8702a] font-bold">{target.bindingProbability}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/40">Desirability</span>
                  <span className="text-emerald-400 font-bold">{target.desirability}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Target Deep Dive Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white/[0.02] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-xl text-white">{selectedTarget.name}</span>
            <span className="text-sm text-white/50">· {selectedTarget.fullName}</span>
          </div>

          <p className="text-sm text-white/80 leading-relaxed font-sans font-normal">
            {selectedTarget.description}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs">
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-white/40 uppercase block">wwPDB Entry</span>
              <span className="font-bold text-white mt-0.5 block">{selectedTarget.pdbId}</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-white/40 uppercase block">Total Residues</span>
              <span className="font-bold text-white mt-0.5 block">{selectedTarget.residuesCount} AA</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-white/40 uppercase block">10 Å Pocket Size</span>
              <span className="font-bold text-white mt-0.5 block">{selectedTarget.pocketResiduesCount} Residues</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5 col-span-2 sm:col-span-3">
              <span className="text-[10px] text-white/40 uppercase block">Reference Co-Crystallized Ligand</span>
              <span className="font-bold text-[#e8702a] mt-0.5 block">{selectedTarget.referenceLigand}</span>
            </div>
          </div>

          {/* Model Metrics */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col gap-3">
            <span className="text-xs font-mono tracking-wider uppercase text-white/50">
              Verified Model Outputs (V10 Baseline)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div>
                <span className="text-white/40 text-[10px] block">EGNN BINDING</span>
                <span className="font-bold text-[#e8702a] text-sm">{selectedTarget.bindingProbability}</span>
              </div>
              <div>
                <span className="text-white/40 text-[10px] block">MPO DESIRABILITY</span>
                <span className="font-bold text-emerald-400 text-sm">{selectedTarget.desirability}</span>
              </div>
              {selectedTarget.physicsScore && (
                <div>
                  <span className="text-white/40 text-[10px] block">PHYSICS SCORE</span>
                  <span className="font-bold text-white text-sm">{selectedTarget.physicsScore}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => onOpenExplainability(selectedTarget.id)}
              className="w-full bg-[#e8702a] hover:bg-[#d2611f] text-white text-xs font-semibold py-3 rounded-2xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Launch 3D Explainability Viewer</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Side: Target Complex Image & Top Hotspots */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-black flex items-center justify-center">
            <img
              src={selectedTarget.imagePath}
              alt={`${selectedTarget.name} Complex`}
              className="w-full h-full object-contain p-2"
              onError={(e) => {
                // Fallback to placeholder if asset not ready
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white/80">
              {selectedTarget.name} · PDB {selectedTarget.pdbId}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono tracking-wider uppercase text-white/50">
              Top Attention Hotspot Residues (EGNN Cross-Attention)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {selectedTarget.topHotspots.map((res) => (
                <span
                  key={res}
                  className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 font-mono text-xs text-white font-medium"
                >
                  Residue {res}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Target Comparison Table */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono tracking-widest uppercase text-white/40">
            Target Comparison Table (Click column to sort)
          </span>
          <span className="text-[11px] font-mono text-white/50">
            5 Validated Target Sets
          </span>
        </div>

        <div className="w-full overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02]">
          <table className="w-full text-left text-xs font-mono border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-white/50 text-[10px] uppercase tracking-wider">
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('name')}>
                  <div className="flex items-center gap-1">Target <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('pdbId')}>
                  <div className="flex items-center gap-1">PDB ID <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-4">Protein Class</th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('residuesCount')}>
                  <div className="flex items-center gap-1">AA Count <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('pocketResiduesCount')}>
                  <div className="flex items-center gap-1">Pocket Residues <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-4">Reference Ligand</th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('bindingProbability')}>
                  <div className="flex items-center gap-1">Binding Prob <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-4 cursor-pointer hover:text-white" onClick={() => handleSort('desirability')}>
                  <div className="flex items-center gap-1">Desirability <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedTargets.map((target) => (
                <tr
                  key={target.id}
                  onClick={() => setSelectedTargetId(target.id)}
                  className={`border-b border-white/5 transition-colors cursor-pointer ${
                    target.id === selectedTargetId ? 'bg-white/10 text-white' : 'hover:bg-white/[0.04] text-white/80'
                  }`}
                >
                  <td className="p-4 font-bold text-white">{target.name}</td>
                  <td className="p-4 text-[#e8702a]">{target.pdbId}</td>
                  <td className="p-4 text-white/60 font-sans">{target.proteinClass}</td>
                  <td className="p-4">{target.residuesCount}</td>
                  <td className="p-4">{target.pocketResiduesCount}</td>
                  <td className="p-4 text-white/70 font-sans truncate max-w-[160px]">{target.referenceLigand.split('/')[0]}</td>
                  <td className="p-4 font-bold text-[#e8702a]">{target.bindingProbability}</td>
                  <td className="p-4 font-bold text-emerald-400">{target.desirability}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenExplainability(target.id);
                      }}
                      className="px-3 py-1 rounded-full bg-white/10 hover:bg-[#e8702a] hover:text-white transition-colors text-[10px]"
                    >
                      3D Hotspots
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
