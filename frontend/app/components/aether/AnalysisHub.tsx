'use client';

import React, { useState } from 'react';
import { ACTIVE_LEARNING_BALD, ActiveLearningItem } from '../../data/aetherV10Data';
import { Sparkles, Activity, Layers, Copy, Check, Info, ShieldAlert, BarChart2 } from 'lucide-react';

interface AnalysisHubProps {
  initialTab?: 'active-learning' | 'explainability' | 'calibration';
}

export default function AnalysisHub({
  initialTab = 'active-learning'
}: AnalysisHubProps) {
  const [activeTab, setActiveTab] = useState<'active-learning' | 'explainability' | 'calibration'>(initialTab);
  const [alMethod, setAlMethod] = useState<'BALD' | 'Entropy' | 'CoreSet'>('BALD');
  const [copiedSmiles, setCopiedSmiles] = useState<string | null>(null);

  const handleCopy = (smiles: string) => {
    navigator.clipboard.writeText(smiles);
    setCopiedSmiles(smiles);
    setTimeout(() => setCopiedSmiles(null), 2000);
  };

  return (
    <div className="w-full flex flex-col gap-8 text-white select-none">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e8702a] uppercase mb-2">
            <Activity className="w-3.5 h-3.5" />
            <span>Analytical & Explainability Suite</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal font-sans tracking-tight text-white">
            Active Learning & Model Interpretability
          </h2>
          <p className="text-sm text-white/60 font-sans mt-1">
            Epistemic uncertainty sampling, global SHAP feature importance, and probability calibration reliability.
          </p>
        </div>

        {/* Sub-Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-white/5 rounded-2xl border border-white/10 text-xs font-mono">
          <button
            onClick={() => setActiveTab('active-learning')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'active-learning' ? 'bg-[#e8702a] text-white font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Active Learning
          </button>
          <button
            onClick={() => setActiveTab('explainability')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'explainability' ? 'bg-[#e8702a] text-white font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            SHAP Explainability
          </button>
          <button
            onClick={() => setActiveTab('calibration')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'calibration' ? 'bg-[#e8702a] text-white font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Calibration
          </button>
        </div>
      </div>

      {/* 1. ACTIVE LEARNING TAB */}
      {activeTab === 'active-learning' && (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-medium text-white">
                Uncertainty-Guided Acquisition ({alMethod})
              </h3>
              <p className="text-xs text-white/60 font-sans mt-0.5">
                Isolating high-information molecular candidates to maximize learning efficiency per wet-lab assay cycle.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-white/5 rounded-2xl border border-white/10 font-mono text-xs">
              {(['BALD', 'Entropy', 'CoreSet'] as const).map((method) => (
                <button
                  key={method}
                  onClick={() => setAlMethod(method)}
                  className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                    alMethod === method ? 'bg-[#e8702a] text-white font-bold' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          {/* Top 5 Informative BALD Table */}
          <div className="w-full overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02]">
            <table className="w-full text-left text-xs font-mono border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-white/50 text-[10px] uppercase tracking-wider">
                  <th className="p-4">Rank</th>
                  <th className="p-4">{alMethod} Score</th>
                  <th className="p-4">Predicted Prob</th>
                  <th className="p-4">Molecular SMILES String</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {ACTIVE_LEARNING_BALD.map((item) => (
                  <tr key={item.rank} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
                    <td className="p-4 font-bold text-white">#{item.rank}</td>
                    <td className="p-4 font-bold text-[#e8702a]">{item.baldScore}</td>
                    <td className="p-4 text-emerald-400">{item.predictedProbability}</td>
                    <td className="p-4 text-white/80 font-sans break-all max-w-[340px]">{item.smiles}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleCopy(item.smiles)}
                        className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors text-[10px] inline-flex items-center gap-1"
                      >
                        {copiedSmiles === item.smiles ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>Copy</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. SHAP EXPLAINABILITY TAB */}
      {activeTab === 'explainability' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white/[0.02] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h3 className="text-2xl font-medium text-white">
              Global Feature Attribution (SHAP)
            </h3>
            <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed font-normal">
              SHAP (SHapley Additive exPlanations) values quantify how individual molecular graph descriptors and ESM-2 protein embeddings push model predictions towards binding activity or inactivity.
            </p>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col gap-2 text-xs font-sans">
              <span className="text-[10px] font-mono uppercase text-white/40 tracking-wider">Scientific Distinction</span>
              <p className="text-white/70">
                <strong className="text-white">Model Attribution ≠ Causal Biology:</strong> SHAP values explain internal model feature utilization rather than proven physical thermodynamic causal mechanisms.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono text-xs pt-2">
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-white/40 uppercase block">Positive Drivers</span>
                <span className="text-emerald-400 mt-1 block">Aromatic rings, H-bond donors</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-white/40 uppercase block">Negative Drivers</span>
                <span className="text-rose-400 mt-1 block">High rotatable bonds, charge clashes</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-3">
            <span className="text-xs font-mono tracking-wider uppercase text-white/50">
              Verified SHAP Summary Beeswarm Plot
            </span>
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-black flex items-center justify-center">
              <img
                src="/visualizations/shap_summary.png"
                alt="SHAP Summary Plot"
                className="w-full h-full object-contain p-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. CALIBRATION TAB */}
      {activeTab === 'calibration' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white/[0.02] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h3 className="text-2xl font-medium text-white">
              Probability Calibration Curves
            </h3>
            <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed font-normal">
              Reliability diagrams compare model output predicted probabilities against observed experimental event frequencies to ensure outputs reflect genuine likelihoods rather than overconfident artifacts.
            </p>

            <div className="grid grid-cols-2 gap-3 font-mono text-xs pt-2">
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-white/40 uppercase block">Expected Calibration Error</span>
                <span className="font-bold text-white mt-1 block">ECE ≤ 0.042</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-white/40 uppercase block">Calibration Method</span>
                <span className="font-bold text-[#e8702a] mt-1 block">Isotonic / Platt Scaling</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-3">
            <span className="text-xs font-mono tracking-wider uppercase text-white/50">
              Verified Reliability Diagram
            </span>
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-black flex items-center justify-center">
              <img
                src="/visualizations/calibration_curves.png"
                alt="Calibration Reliability Plot"
                className="w-full h-full object-contain p-2"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
