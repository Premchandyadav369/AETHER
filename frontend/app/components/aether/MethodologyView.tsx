'use client';

import React from 'react';
import { Cpu, Dna, Layers, Zap, Sparkles, ShieldCheck, Database, Atom, Compass } from 'lucide-react';

export default function MethodologyView() {
  const methodologySections = [
    {
      num: '01',
      title: 'Data Ingestion & Auto-Discovery',
      desc: 'Universal automated dataset discovery parsing MoleculeNet, ChEMBL, and Kaggle input environments. Canonical SMILES standardization and salt stripping via RDKit.'
    },
    {
      num: '02',
      title: 'Protein Sequence Representation',
      desc: 'Evolutionary protein language modeling utilizing pre-trained ESM-2 models to generate 480-dimensional residue embeddings capturing deep homology.'
    },
    {
      num: '03',
      title: 'Molecular 3D Conformer Generation',
      desc: 'Distance Geometry (ETKDG v3) conformer generation refined by MMFF94 force-field energy minimization to provide 3D atomic coordinates.'
    },
    {
      num: '04',
      title: 'E(3)-Equivariant Geometric Learning',
      desc: 'EGNN architecture updates coordinate vectors and invariant node features iteratively, ensuring SO(3) rotational and SE(3) translational equivariance.'
    },
    {
      num: '05',
      title: 'Cross-Attention Binding Classifier',
      desc: 'Bidirectional multi-head cross-attention mechanism projecting protein pocket residues and ligand atom coordinates into a shared interaction subspace.'
    },
    {
      num: '06',
      title: 'Pocket-Conditioned Flow Matching',
      desc: 'Continuous-time flow matching generating novel 3D atomic ligand structures conditioned on 10 Å target binding cleft geometries.'
    },
    {
      num: '07',
      title: 'Physics-Informed Solvation & Strain',
      desc: 'Semi-empirical electrostatic solvation energy, Lennard-Jones van der Waals contacts, and internal ligand torsional strain penalties.'
    },
    {
      num: '08',
      title: 'Bayesian Multi-Objective Ranking (MPO)',
      desc: 'Derringer-Suich geometric desirability functions simultaneously weighting predicted potency, QED drug-likeness, synthetic accessibility proxy, and ADMET profiles.'
    },
    {
      num: '09',
      title: 'Active Learning Uncertainty Sampling',
      desc: 'Bayesian Active Learning by Disagreement (BALD) quantifying epistemic model uncertainty across unlabelled compound libraries.'
    },
    {
      num: '10',
      title: 'Interpretable Residue Attribution (XAI)',
      desc: 'Direct extraction of cross-attention weights mapped to 3D PDB coordinates alongside global SHAP feature attribution distributions.'
    }
  ];

  return (
    <div className="w-full flex flex-col gap-10 text-white select-none">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e8702a] uppercase mb-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Methodology Specification</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal font-sans tracking-tight text-white">
            Architecture & Algorithmic Formulation
          </h2>
          <p className="text-sm text-white/60 font-sans mt-1">
            Ten-stage pipeline spanning protein language modeling, equivariant geometric GNNs, and active learning.
          </p>
        </div>

        {/* Research Profile Badge */}
        <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-2 font-mono text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-white/40 uppercase text-[10px]">Status:</span>
          <span className="text-white font-bold">V10 OMEGA Verified Profile</span>
        </div>
      </div>

      {/* 10-Stage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {methodologySections.map((sec) => (
          <div
            key={sec.num}
            className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#e8702a] px-2 py-0.5 rounded bg-[#e8702a]/10 border border-[#e8702a]/20">
                STAGE {sec.num}
              </span>
            </div>

            <h3 className="text-lg font-medium text-white">{sec.title}</h3>

            <p className="text-xs text-white/70 font-sans leading-relaxed">
              {sec.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
