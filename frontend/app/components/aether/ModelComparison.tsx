'use client';

import React from 'react';
import { CAPABILITY_COMPARISON, CapabilityComparisonItem } from '../../data/aetherV10Data';
import { ShieldAlert, Check, X, Info, Layers, ArrowLeft } from 'lucide-react';

interface ModelComparisonProps {
  onBackToBenchmarks: () => void;
}

export default function ModelComparison({ onBackToBenchmarks }: ModelComparisonProps) {
  return (
    <div className="w-full flex flex-col gap-8 text-white select-none">
      {/* Navigation Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToBenchmarks}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
            title="Back to Benchmarks"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-2xl md:text-3xl font-normal font-sans tracking-tight text-white">
              AETHER-RAMI vs Existing Systems
            </h2>
            <p className="text-xs text-white/60 font-sans mt-0.5">
              Architectural & platform capability comparison across computational biology frameworks
            </p>
          </div>
        </div>
      </div>

      {/* Mandatory Scientific Disclaimer Card */}
      <div className="p-5 rounded-3xl bg-[#e8702a]/10 border border-[#e8702a]/30 flex items-start gap-3.5 text-xs text-white/80 font-sans leading-relaxed">
        <ShieldAlert className="w-5 h-5 text-[#e8702a] shrink-0 mt-0.5" />
        <div className="flex flex-col gap-1">
          <strong className="text-white font-medium uppercase font-mono tracking-wider">
            Important Capability Comparison Disclaimer
          </strong>
          <p>
            This matrix compares <strong>reported platform architectural features and module scopes</strong>.
            It is <strong>NOT a controlled head-to-head performance benchmark</strong> across identical datasets, splits, hardware, metrics, or experimental conditions.
          </p>
        </div>
      </div>

      {/* Capability Comparison Table */}
      <div className="w-full overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02]">
        <table className="w-full text-left text-xs font-mono border-collapse min-w-[800px]">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.03] text-white/50 text-[10px] uppercase tracking-wider">
              <th className="p-4">Platform Scope / Capability</th>
              <th className="p-4 text-center font-bold text-[#e8702a]">AETHER-RAMI V10</th>
              <th className="p-4 text-center">DeepDTA</th>
              <th className="p-4 text-center">GraphDTA</th>
              <th className="p-4 text-center">REINVENT</th>
              <th className="p-4 text-center">DiffSBDD</th>
              <th className="p-4 text-center">AlphaFold3</th>
            </tr>
          </thead>
          <tbody>
            {CAPABILITY_COMPARISON.map((row) => (
              <tr key={row.capability} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
                <td className="p-4 font-sans text-xs text-white/90 font-medium">{row.capability}</td>
                <td className="p-4 text-center bg-[#e8702a]/5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-400/20 text-emerald-400">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                </td>
                <td className="p-4 text-center">
                  {row.deepDta ? (
                    <span className="text-emerald-400">✓</span>
                  ) : (
                    <span className="text-white/20">—</span>
                  )}
                </td>
                <td className="p-4 text-center">
                  {row.graphDta ? (
                    <span className="text-emerald-400">✓</span>
                  ) : (
                    <span className="text-white/20">—</span>
                  )}
                </td>
                <td className="p-4 text-center">
                  {row.reinvent ? (
                    <span className="text-emerald-400">✓</span>
                  ) : (
                    <span className="text-white/20">—</span>
                  )}
                </td>
                <td className="p-4 text-center">
                  {row.diffSbdd ? (
                    <span className="text-emerald-400">✓</span>
                  ) : (
                    <span className="text-white/20">—</span>
                  )}
                </td>
                <td className="p-4 text-center">
                  {row.alphaFold3 ? (
                    <span className="text-emerald-400">✓</span>
                  ) : (
                    <span className="text-white/20">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
