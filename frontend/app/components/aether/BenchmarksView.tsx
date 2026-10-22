'use client';

import React, { useState } from 'react';
import {
  CLASSIFICATION_BENCHMARK,
  REGRESSION_BENCHMARK,
  ClassificationBenchmarkItem,
  RegressionBenchmarkItem
} from '../../data/aetherV10Data';
import { BarChart3, Activity, Layers, ArrowUpRight, Info, CheckCircle2 } from 'lucide-react';

interface BenchmarksViewProps {
  onOpenComparison: () => void;
  onOpenVisualizations?: () => void;
}

type ClassMetric = 'rocAuc' | 'f1' | 'mcc';
type RegMetric = 'r2Split' | 'r2Cv' | 'r2RidgePca' | 'rmse' | 'cIndex';

export default function BenchmarksView({
  onOpenComparison,
  onOpenVisualizations
}: BenchmarksViewProps) {
  const [selectedClassMetric, setSelectedClassMetric] = useState<ClassMetric>('rocAuc');
  const [selectedRegMetric, setSelectedRegMetric] = useState<RegMetric>('r2Split');

  return (
    <div className="w-full flex flex-col gap-10 text-white select-none">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e8702a] uppercase mb-2">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Quantitative Research Evidence</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal font-sans tracking-tight text-white">
            How does AETHER-RAMI perform?
          </h2>
          <p className="text-sm text-white/60 font-sans mt-1">
            V10 OMEGA benchmark results across 12 classification architectures and 5 regression tasks.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenComparison}
            className="px-5 py-2.5 rounded-full bg-[#e8702a] hover:bg-[#d2611f] text-xs font-semibold text-white transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <span>Model Capability Matrix</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Metric Wall Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-[#e8702a] uppercase">
            BEST OBSERVED ROC-AUC
          </span>
          <span className="text-3xl font-bold text-white font-mono mt-1">0.8043</span>
          <span className="text-xs text-white/50 mt-1">Random Forest (V10 Benchmark)</span>
        </div>

        <div className="p-5 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase">
            STRONGEST REGRESSION
          </span>
          <span className="text-3xl font-bold text-white font-mono mt-1">0.910</span>
          <span className="text-xs text-white/50 mt-1">ESOL Aqueous Solubility R²</span>
        </div>

        <div className="p-5 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
            DTI AFFINITY PREDICTION
          </span>
          <span className="text-3xl font-bold text-white font-mono mt-1">0.823</span>
          <span className="text-xs text-white/50 mt-1">BindingDTA Ki R²</span>
        </div>

        <div className="p-5 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col">
          <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
            FOUNDATION EGNN 3D
          </span>
          <span className="text-3xl font-bold text-white font-mono mt-1">0.7615</span>
          <span className="text-xs text-white/50 mt-1">Equivariant GNN ROC-AUC</span>
        </div>
      </div>

      {/* 1. Classification Benchmark Section */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-medium text-white">
              Classification Benchmark (12 Evaluated Models)
            </h3>
            <p className="text-xs text-white/60 font-sans mt-0.5">
              Evaluated on the unified multi-task molecular benchmark dataset under identical train/test splits.
            </p>
          </div>

          {/* Metric Switcher */}
          <div className="flex items-center gap-1 p-1 bg-white/5 rounded-2xl border border-white/10 font-mono text-xs">
            <button
              onClick={() => setSelectedClassMetric('rocAuc')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedClassMetric === 'rocAuc' ? 'bg-[#e8702a] text-white font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              ROC-AUC
            </button>
            <button
              onClick={() => setSelectedClassMetric('f1')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedClassMetric === 'f1' ? 'bg-[#e8702a] text-white font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              F1 Score
            </button>
            <button
              onClick={() => setSelectedClassMetric('mcc')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedClassMetric === 'mcc' ? 'bg-[#e8702a] text-white font-bold' : 'text-white/60 hover:text-white'
              }`}
            >
              MCC
            </button>
          </div>
        </div>

        {/* Visual Bar Leaderboard */}
        <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col gap-3">
          {CLASSIFICATION_BENCHMARK.map((item, index) => {
            const val = item[selectedClassMetric];
            const percent = (val / 0.85) * 100;
            return (
              <div key={item.model} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-white/30 w-5">#{index + 1}</span>
                    <span className="font-bold text-white">{item.model}</span>
                    {item.isBest && (
                      <span className="px-1.5 py-0.2 rounded text-[8px] font-mono bg-emerald-400/20 text-emerald-400 border border-emerald-400/30 uppercase">
                        Best Model
                      </span>
                    )}
                    <span className="text-[10px] text-white/40 font-sans hidden sm:inline">({item.category})</span>
                  </div>
                  <span className="font-bold text-[#e8702a]">{val.toFixed(4)}</span>
                </div>

                <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.isBest
                        ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                        : item.category === 'GNN/Geometric'
                        ? 'bg-gradient-to-r from-cyan-600 to-cyan-400'
                        : 'bg-gradient-to-r from-[#e8702a] to-amber-400'
                    }`}
                    style={{ width: `${Math.min(percent, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Scientific Observation Card (Required by Specification) */}
        <div className="p-5 rounded-3xl bg-white/[0.02] border border-white/10 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-[#e8702a] shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1 text-xs font-sans leading-relaxed">
            <strong className="text-white font-medium uppercase font-mono tracking-wider">Scientific Observation</strong>
            <p className="text-white/70">
              The strongest observed classification result in this benchmark comes from <strong>Random Forest at ROC-AUC 0.8043</strong>.
              The <strong>Foundation EGNN reaches 0.7615 ROC-AUC</strong>, while the 2D GIN and GATv2 baselines reach <strong>0.7386</strong> and <strong>0.7284</strong> respectively.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Regression Benchmark Section */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-medium text-white">
              Regression Performance (5 Continuous Tasks)
            </h3>
            <p className="text-xs text-white/60 font-sans mt-0.5">
              Evaluating aqueous solubility, lipophilicity, and experimental DTI binding affinities (Kd, Ki, IC50).
            </p>
          </div>
        </div>

        <div className="w-full overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02]">
          <table className="w-full text-left text-xs font-mono border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-white/50 text-[10px] uppercase tracking-wider">
                <th className="p-4">Task Name</th>
                <th className="p-4">Train N</th>
                <th className="p-4">Test N</th>
                <th className="p-4">RMSE</th>
                <th className="p-4">R² Split</th>
                <th className="p-4">R² 5-Fold CV</th>
                <th className="p-4">R² Ridge+PCA</th>
                <th className="p-4">C-Index</th>
              </tr>
            </thead>
            <tbody>
              {REGRESSION_BENCHMARK.map((reg) => (
                <tr key={reg.task} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
                  <td className="p-4 font-bold text-white">{reg.task}</td>
                  <td className="p-4 text-white/60">{reg.trainN}</td>
                  <td className="p-4 text-white/60">{reg.testN}</td>
                  <td className="p-4 text-white/80">{reg.rmse.toFixed(3)}</td>
                  <td className="p-4 font-bold text-emerald-400">{reg.r2Split.toFixed(3)}</td>
                  <td className="p-4 text-white/90">{reg.r2Cv.toFixed(3)}</td>
                  <td className="p-4 text-white/70">{reg.r2RidgePca.toFixed(3)}</td>
                  <td className="p-4 font-bold text-[#e8702a]">{reg.cIndex.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
