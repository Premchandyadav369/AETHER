'use client';

import React from 'react';
import { BarChart3, ArrowUpRight, Image as ImageIcon, Layers, Activity, Sparkles, Database, CheckCircle2 } from 'lucide-react';

interface ResultsViewProps {
  onOpenVisualizations: () => void;
  onOpenBenchmarks: () => void;
  onOpenTarget: (targetId: string) => void;
}

export default function ResultsView({
  onOpenVisualizations,
  onOpenBenchmarks,
  onOpenTarget
}: ResultsViewProps) {
  return (
    <div className="w-full flex flex-col gap-10 text-white select-none">
      {/* Results Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e8702a] uppercase mb-2">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>V10 OMEGA Evidence Wall</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal font-sans tracking-tight text-white">
            What did the system actually achieve?
          </h2>
          <p className="text-sm text-white/60 font-sans mt-1">
            Empirical experimental benchmarks and validated model outputs from the V10 OMEGA computational framework.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenVisualizations}
            className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-white transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#e8702a]" />
            <span>Publication Figures (14+)</span>
          </button>
          <button
            onClick={onOpenBenchmarks}
            className="px-5 py-2.5 rounded-full bg-[#e8702a] hover:bg-[#d2611f] text-xs font-semibold text-white transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <span>Detailed Benchmark</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Clean Metric Wall */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-[#e8702a] uppercase">
            BEST ROC-AUC
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-white font-mono mt-1">0.8043</span>
          <span className="text-[11px] text-white/50 mt-0.5">Random Forest</span>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase">
            ESOL R²
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-white font-mono mt-1">0.910</span>
          <span className="text-[11px] text-white/50 mt-0.5">Solubility Fit</span>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
            BINDINGDTA KI R²
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-white font-mono mt-1">0.823</span>
          <span className="text-[11px] text-white/50 mt-0.5">Affinity Task</span>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
            TARGETS
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-white font-mono mt-1">5</span>
          <span className="text-[11px] text-white/50 mt-0.5">Reference Proteins</span>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
            BENCHMARK TASKS
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-white font-mono mt-1">9</span>
          <span className="text-[11px] text-white/50 mt-0.5">Multi-Task Splits</span>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
            DTI TASKS
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-white font-mono mt-1">3</span>
          <span className="text-[11px] text-white/50 mt-0.5">Kd, Ki, IC50</span>
        </div>
      </div>

      {/* Scientific Result Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase">
              BEST CLASSIFICATION RESULT
            </span>
            <h3 className="text-xl font-medium text-white">ROC-AUC 0.8043</h3>
            <p className="text-xs text-white/70 font-sans leading-relaxed">
              Random Forest achieved the top classification result (0.8043 ROC-AUC, 0.7712 F1, 0.5841 MCC). The Foundation EGNN 3D model reached 0.7615 ROC-AUC, outperforming 2D GIN (0.7386) and GATv2 (0.7284).
            </p>
          </div>
          <button
            onClick={onOpenBenchmarks}
            className="text-xs font-mono text-[#e8702a] hover:text-[#d2611f] flex items-center gap-1 cursor-pointer"
          >
            <span>View 12-Model Comparison →</span>
          </button>
        </div>

        <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
              STRONGEST REGRESSION FIT
            </span>
            <h3 className="text-xl font-medium text-white">ESOL R² 0.910</h3>
            <p className="text-xs text-white/70 font-sans leading-relaxed">
              Aqueous solubility regression achieved R² = 0.910 on the test split (0.894 5-fold CV, RMSE 0.582). BindingDTA affinity tasks demonstrated Ki R² = 0.823 and Kd R² = 0.814.
            </p>
          </div>
          <button
            onClick={onOpenBenchmarks}
            className="text-xs font-mono text-[#e8702a] hover:text-[#d2611f] flex items-center gap-1 cursor-pointer"
          >
            <span>View Regression Metrics →</span>
          </button>
        </div>

        <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-mono tracking-widest text-[#e8702a] uppercase">
              TARGET EXPLAINABILITY
            </span>
            <h3 className="text-xl font-medium text-white">SHAP + Cross-Attention</h3>
            <p className="text-xs text-white/70 font-sans leading-relaxed">
              Residue-level cross-attention highlights catalytic hotspots on 3D PDB coordinates, while global SHAP feature importance confirms aromatic ring and H-bond donor contributions.
            </p>
          </div>
          <button
            onClick={() => onOpenTarget('egfr')}
            className="text-xs font-mono text-[#e8702a] hover:text-[#d2611f] flex items-center gap-1 cursor-pointer"
          >
            <span>Explore EGFR 3D Hotspots →</span>
          </button>
        </div>
      </div>

      {/* Featured Dashboard Renders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col gap-3">
          <span className="text-xs font-mono tracking-wider uppercase text-white/50">
            Multi-Model ROC-AUC Curves (V10 Benchmark)
          </span>
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-black flex items-center justify-center">
            <img
              src="/visualizations/roc_curves.png"
              alt="Multi-Model ROC Curves"
              className="w-full h-full object-contain p-2"
            />
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col gap-3">
          <span className="text-xs font-mono tracking-wider uppercase text-white/50">
            Master Executive V10 Dashboard
          </span>
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-black flex items-center justify-center">
            <img
              src="/visualizations/v10_dashboard.png"
              alt="Master V10 Dashboard"
              className="w-full h-full object-contain p-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
