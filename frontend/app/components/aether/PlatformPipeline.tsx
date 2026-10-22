'use client';

import React, { useState } from 'react';
import {
  Layers, Atom, Sparkles, ShieldCheck, Database, Zap, Cpu, ArrowRight, CheckCircle2, Info
} from 'lucide-react';
import { TARGETS_DATA } from '../../data/aetherV10Data';

interface PlatformPipelineProps {
  onNavigateToTarget: (targetId: string) => void;
  onNavigateToMolecules: () => void;
  onNavigateToExplainability: (targetId: string) => void;
}

const PIPELINE_STAGES = [
  {
    id: 'seq',
    title: 'Protein Sequence',
    category: 'Target Input',
    desc: 'FASTA sequence parsing and amino acid tokenization for the target receptor.',
    math: 'S = (s_1, s_2, ..., s_L), s_i \\in \\{20\\ \\text{canonical amino acids}\\}',
    metric: '312 AA (EGFR kinase domain)'
  },
  {
    id: 'esm2',
    title: 'ESM-2 Embeddings',
    category: 'Protein LM',
    desc: 'Deep evolutionary representations extracted from pre-trained ESM-2 language model.',
    math: 'H_{\\text{prot}} \\in \\mathbb{R}^{L \\times 480}',
    metric: '480-dimensional latent representation'
  },
  {
    id: 'pdb3d',
    title: '3D Structure Parsing',
    category: 'Crystallography',
    desc: 'wwPDB high-resolution coordinate parsing and atom-level connectivity graph construction.',
    math: 'X_{\\text{prot}} \\in \\mathbb{R}^{N \\times 3},\\ \\mathcal{E}_{ij} = \\mathbb{I}(\\|x_i - x_j\\| \\le 4.5\\ \\text{Å})',
    metric: '2.16 Å – 2.60 Å X-ray resolution'
  },
  {
    id: 'pocket',
    title: '10 Å Pocket Extraction',
    category: 'Active Cleft',
    desc: 'Spherical 10 Å radius geometric extraction centering on reference co-crystallized ligand centroids.',
    math: '\\mathcal{P} = \\{ v_i \\in \\mathcal{V}_{\\text{prot}} \\mid \\min_k \\|x_i - x_k^{\\text{lig}}\\| \\le 10.0\\ \\text{Å} \\}',
    metric: '23 pocket residues (EGFR S1-S4)'
  },
  {
    id: 'egnn',
    title: 'EGNN 3D Geometric GNN',
    category: 'Equivariant Model',
    desc: 'E(3)-equivariant graph neural network updating 3D atomic coordinates and invariant node embeddings.',
    math: 'x_i^{(l+1)} = x_i^{(l)} + \\sum_{j \\ne i} (x_i - x_j) \\phi_x(h_i, h_j, \\|x_i - x_j\\|^2)',
    metric: '0.7615 Foundation EGNN ROC-AUC'
  },
  {
    id: 'crossattn',
    title: 'Cross-Attention Layer',
    category: 'XAI & Binding',
    desc: 'Multi-head cross-attention mechanism computing bidirectional target-ligand contact importance.',
    math: 'A_{ij} = \\text{softmax}\\left( \\frac{Q_i K_j^T}{\\sqrt{d}} \\right), \\quad Q \\in \\text{Prot}, K \\in \\text{Lig}',
    metric: 'Top 8 residue attention weights'
  },
  {
    id: 'binding',
    title: 'Binding Prediction',
    category: 'Scoring',
    desc: 'Quantitative binding probability output and dual classification/regression scoring.',
    math: 'P(\\text{Active}) = \\sigma(W \\cdot [h_{\\text{pocket}} \\parallel h_{\\text{lig}}] + b)',
    metric: '0.7889 EGFR binding probability'
  },
  {
    id: 'gen',
    title: 'Pocket Flow-Matching',
    category: 'De Novo Sampling',
    desc: 'Continuous-time flow matching generating 3D atomic ligand coordinates conditioned on pocket shape.',
    math: 'dX_t = v_t(X_t, t \\mid \\mathcal{P}) dt, \\quad X_0 \\sim \\mathcal{N}(0, I)',
    metric: '5 target-specific de novo leads'
  },
  {
    id: 'physics',
    title: 'Physics-Informed Scoring',
    category: 'Energetics',
    desc: 'Semi-empirical van der Waals, electrostatic solvation, and torsional strain energy evaluation.',
    math: 'E_{\\text{physics}} = E_{\\text{vdW}} + E_{\\text{Coulomb}} + \\Delta G_{\\text{solv}} + E_{\\text{strain}}',
    metric: '94.919 physics score (EGFR candidate)'
  },
  {
    id: 'mpo',
    title: 'Bayesian Pareto MPO',
    category: 'Multi-Objective',
    desc: 'Simultaneous optimization across binding affinity, QED drug-likeness, SA score, and ADMET safety.',
    math: 'D(\\mathbf{y}) = \\left( \\prod_{k=1}^M d_k(y_k)^{w_k} \\right)^{1/\\sum w_k}',
    metric: '0.8000 top repurposing desirability'
  },
  {
    id: 'filters',
    title: 'PAINS & SA Filters',
    category: 'Medicinal Chem',
    desc: 'Pan-Assay Interference Compound (PAINS) structural alert scan and heuristic synthetic accessibility.',
    math: '\\text{PAINS} = \\text{False}, \\quad \\text{SA-Score} \\in [1.0, 10.0]',
    metric: 'Heuristic synthetic proxy verified'
  },
  {
    id: 'active_learning',
    title: 'Active Learning (BALD)',
    category: 'Exploration',
    desc: 'Bayesian Active Learning by Disagreement selecting highest epistemic uncertainty chemical candidates.',
    math: '\\text{BALD} = \\mathbb{I}[y; \\mathbf{w} \\mid x, \\mathcal{D}] = \\mathcal{H}[y \\mid x, \\mathcal{D}] - \\mathbb{E}_{\\mathbf{w}}[\\mathcal{H}[y \\mid x, \\mathbf{w}]]',
    metric: 'Top 5 informative candidates isolated'
  }
];

export default function PlatformPipeline({
  onNavigateToTarget,
  onNavigateToMolecules,
  onNavigateToExplainability
}: PlatformPipelineProps) {
  const [selectedStage, setSelectedStage] = useState(PIPELINE_STAGES[3]);

  return (
    <div className="w-full flex flex-col gap-10 text-white select-none">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e8702a] uppercase mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>AETHER-RAMI V10 Architecture</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal font-sans tracking-tight text-white">
            End-to-End Computational Discovery Pipeline
          </h2>
          <p className="text-sm text-white/60 font-sans mt-1">
            Target Sequence → 10 Å Pocket Extraction → EGNN Cross-Attention → Flow-Matching Generation → Bayesian MPO
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateToTarget('egfr')}
            className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-white transition-colors cursor-pointer"
          >
            Target Explorer
          </button>
          <button
            onClick={onNavigateToMolecules}
            className="px-4 py-2 rounded-full bg-[#e8702a] hover:bg-[#d2611f] text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Molecular Gallery
          </button>
        </div>
      </div>

      {/* Interactive Horizontal Pipeline Flowchart */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono tracking-widest uppercase text-white/40">
            Pipeline Execution Flow (Click stage to inspect mathematical formulation)
          </span>
          <span className="text-[11px] font-mono text-white/50">
            12 Sequential Computational Modules
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {PIPELINE_STAGES.map((stage, idx) => {
            const isSelected = selectedStage.id === stage.id;
            return (
              <button
                key={stage.id}
                onClick={() => setSelectedStage(stage)}
                className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-[#e8702a]/15 border-[#e8702a] text-white shadow-lg shadow-[#e8702a]/10'
                    : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/15 text-white/70'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-white/30 font-bold">0{idx + 1}</span>
                  <span className={`px-1.5 py-0.2 rounded text-[8px] uppercase ${isSelected ? 'bg-[#e8702a] text-white' : 'bg-white/10 text-white/50'}`}>
                    {stage.category}
                  </span>
                </div>

                <span className="font-semibold text-xs text-white leading-tight">
                  {stage.title}
                </span>

                <span className="text-[10px] font-mono text-white/40 truncate">
                  {stage.metric}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contextual Stage Detail Inspection Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white/[0.02] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#e8702a] uppercase tracking-wider">
            <Zap className="w-4 h-4" />
            <span>Active Module Inspection · {selectedStage.category}</span>
          </div>

          <h3 className="text-2xl font-medium text-white">
            {selectedStage.title}
          </h3>

          <p className="text-sm text-white/80 leading-relaxed font-sans font-normal">
            {selectedStage.desc}
          </p>

          <div className="p-4 rounded-2xl bg-black/60 border border-white/10 font-mono text-xs text-[#e8702a] flex flex-col gap-1">
            <span className="text-[10px] uppercase text-white/40 tracking-wider">Mathematical Representation</span>
            <span className="font-bold">{selectedStage.math}</span>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5">
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/40">
              Verified Benchmark Output
            </span>
            <span className="text-lg font-bold text-white font-mono">
              {selectedStage.metric}
            </span>
            <p className="text-xs text-white/60 leading-relaxed">
              Derived from verified Kaggle notebook outputs across the 5 reference target validation sets.
            </p>
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-white/10">
            <button
              onClick={() => onNavigateToExplainability('egfr')}
              className="flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>3D Hotspots</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onNavigateToMolecules}
              className="flex-1 py-2 rounded-xl bg-[#e8702a] hover:bg-[#d2611f] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>View Molecules</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Target Quick Switcher Strip */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-mono tracking-widest uppercase text-white/40">
          Curated Reference Targets (V10 Baseline)
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {TARGETS_DATA.map((target) => (
            <button
              key={target.id}
              onClick={() => onNavigateToTarget(target.id)}
              className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.06] hover:border-white/15 transition-all text-left flex flex-col gap-2 group cursor-pointer"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-white group-hover:text-[#e8702a] transition-colors">
                  {target.name}
                </span>
                <span className="font-mono text-[10px] text-white/40">{target.pdbId}</span>
              </div>
              <span className="text-[11px] text-white/60 truncate">{target.proteinClass}</span>
              <div className="flex items-center justify-between text-[10px] font-mono text-white/40 pt-2 border-t border-white/5">
                <span>Binding Prob</span>
                <span className="text-[#e8702a] font-bold">{target.bindingProbability}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
