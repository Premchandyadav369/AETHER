'use client';

import React from 'react';
import { DATASET_INVENTORY, DatasetItem } from '../../data/aetherV10Data';
import { Database, Layers, ArrowUpRight, BarChart2 } from 'lucide-react';

export default function DatasetsView() {
  const totalMolecules = DATASET_INVENTORY.reduce((acc, d) => acc + d.count, 0);

  return (
    <div className="w-full flex flex-col gap-10 text-white select-none">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e8702a] uppercase mb-2">
            <Database className="w-3.5 h-3.5" />
            <span>Curated Benchmark Inventory</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal font-sans tracking-tight text-white">
            Benchmark Dataset Inventory (9 Public Corpora)
          </h2>
          <p className="text-sm text-white/60 font-sans mt-1">
            Universal dataset loading pipeline evaluating classification, bioassays, toxicity, and aqueous solubility.
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/10">
            <span className="text-white/40 text-[10px] uppercase block">Total Molecules</span>
            <span className="font-bold text-emerald-400 text-base mt-0.5 block">{totalMolecules.toLocaleString()}</span>
          </div>
          <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/10">
            <span className="text-white/40 text-[10px] uppercase block">Benchmark Tasks</span>
            <span className="font-bold text-[#e8702a] text-base mt-0.5 block">9 Datasets</span>
          </div>
        </div>
      </div>

      {/* Dataset Inventory Table */}
      <div className="flex flex-col gap-4">
        <span className="text-xs font-mono tracking-widest uppercase text-white/40">
          Evaluated MoleculeNet & Curated Datasets
        </span>

        <div className="w-full overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02]">
          <table className="w-full text-left text-xs font-mono border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-white/50 text-[10px] uppercase tracking-wider">
                <th className="p-4">Dataset Name</th>
                <th className="p-4">Molecule Count</th>
                <th className="p-4">Task Type</th>
                <th className="p-4">Target Property</th>
                <th className="p-4">Benchmark Source</th>
                <th className="p-4">Label Format</th>
              </tr>
            </thead>
            <tbody>
              {DATASET_INVENTORY.map((ds) => (
                <tr key={ds.name} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
                  <td className="p-4 font-bold text-white">{ds.name}</td>
                  <td className="p-4 font-bold text-[#e8702a]">{ds.count.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                      ds.taskType === 'Classification'
                        ? 'bg-cyan-400/10 text-cyan-400 border border-cyan-400/20'
                        : 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20'
                    }`}>
                      {ds.taskType}
                    </span>
                  </td>
                  <td className="p-4 text-white/80 font-sans">{ds.targetProperty}</td>
                  <td className="p-4 text-white/60 font-sans">{ds.source}</td>
                  <td className="p-4 text-white/50">{ds.labels}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dataset Overview Figure Card */}
      <div className="p-6 md:p-8 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col gap-4">
        <span className="text-xs font-mono tracking-wider uppercase text-white/50">
          Verified Dataset Distribution Chart
        </span>
        <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden border border-white/10 bg-black flex items-center justify-center">
          <img
            src="/visualizations/dataset_inventory.png"
            alt="Dataset Inventory Distribution"
            className="w-full h-full object-contain p-2"
          />
        </div>
      </div>
    </div>
  );
}
