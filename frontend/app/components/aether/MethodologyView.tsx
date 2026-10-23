'use client';

import React, { useState } from 'react';
import { Cpu, Dna, Layers, Zap, Sparkles, ShieldCheck, Database, Atom, Compass, BookOpen, FlaskConical, Binary, CheckCircle2 } from 'lucide-react';

interface MethodologyStage {
  num: string;
  title: string;
  laymanTitle: string;
  desc: string;
  laymanDesc: string;
  analogy: string;
  formulaOrTech: string;
}

export default function MethodologyView() {
  const [viewMode, setViewMode] = useState<'layman' | 'technical'>('layman');

  const methodologySections: MethodologyStage[] = [
    {
      num: '01',
      title: 'Target Ingestion & Pocket Extraction',
      laymanTitle: 'Finding and Measuring the Protein Lock',
      desc: 'Automated retrieval of crystallographic coordinates (PDB format) or AlphaFold predicted structures. Algorithmic extraction of the 10 Ångström binding pocket surrounding the active site or reference ligand.',
      laymanDesc: 'Before we can build a key, we need to carefully measure the lock. The computer pulls the 3D structure of the disease-causing protein and cuts out just the small 10-Ångström pocket where medicines can bind.',
      analogy: 'Imagine taking a silicone mold of a keyhole so you can study its exact internal grooves and pins.',
      formulaOrTech: 'Pocket Cleft Extraction: S_pocket = { a in Atoms | min_{l in Ligand} ||x_a - x_l|| <= 10.0 A }'
    },
    {
      num: '02',
      title: 'Protein Language Modeling (ESM-2)',
      laymanTitle: 'Reading the Evolutionary Blueprint',
      desc: 'Evolutionary protein language modeling utilizing pre-trained ESM-2 transformers to generate 480-dimensional contextual residue embeddings capturing deep sequence homology and structural propensities.',
      laymanDesc: 'Proteins are written in a biological alphabet of 20 amino acids. We use an AI language model (like GPT, but trained on millions of evolutionary proteins) to read the protein sequence and understand its biological properties.',
      analogy: 'Like a linguist who has read every book in history and instantly understands the grammar and hidden meaning of a rare dialect.',
      formulaOrTech: 'ESM-2 Embedding: e_protein = TransformerEncoder(AA_1, AA_2, ..., AA_L) in R^{L x 480}'
    },
    {
      num: '03',
      title: 'Chemical Encoding & 3D Conformer Generation',
      laymanTitle: 'Converting 2D Formulas into 3D Shapes',
      desc: 'Standardized translation into 100% synthetically valid SELFIES grammar. Conformer sampling using Distance Geometry (ETKDG v3) refined by MMFF94 force-field energy minimization to provide realistic 3D atomic coordinates.',
      laymanDesc: 'Molecules are usually drawn flat on paper, but in the human body they are flexible 3D objects. We convert chemical codes into flexible 3D atomic models and relax their physical bonds so they do not clash.',
      analogy: 'Taking a flat architectural blueprint and building an accurate, flexible 3D scale model.',
      formulaOrTech: 'ETKDGv3 Distance Geometry + MMFF94: E_MMFF = E_bond + E_angle + E_torsion + E_vdW + E_elec'
    },
    {
      num: '04',
      title: 'SE(3)-Equivariant Geometric Learning (EGNN)',
      laymanTitle: 'Physics That Understands 3D Rotation',
      desc: 'Equivariant Graph Neural Network (EGNN) architecture updates coordinate vectors and invariant node features iteratively, preserving physical invariance under rigid Euclidean 3D rotations and translations (SE(3) symmetry).',
      laymanDesc: 'If you rotate a key upside down, it is still the same key. Traditional AI gets confused when objects rotate in 3D, but our geometric neural network naturally understands 3D space and follows real physical symmetry.',
      analogy: 'A self-driving car that recognizes a stop sign from any angle, whether tilted, upside down, or in perspective.',
      formulaOrTech: 'Coordinate Update: x_i^{(l+1)} = x_i^{(l)} + sum_{j in N(i)} (x_i - x_j) phi_x(m_{ij})'
    },
    {
      num: '05',
      title: 'Residue-Level Cross-Attention Classifier',
      laymanTitle: 'Mapping Atom-to-Residue Handshakes',
      desc: 'Bidirectional multi-head cross-attention mechanism projecting protein pocket residues and ligand atom coordinates into a shared interaction subspace, identifying primary catalytic contacts.',
      laymanDesc: 'The AI zooms in on the handshake between the drug and the protein. It calculates exactly which atoms on the drug are touching which amino acids in the protein pocket, highlighting the strongest points of contact.',
      analogy: 'Thermal imaging camera showing exactly where two hands make warm contact during a handshake.',
      formulaOrTech: 'Attention: A_{ij} = softmax( (Q_ligand K_pocket^T) / sqrt(d_k) )'
    },
    {
      num: '06',
      title: 'Target-Conditioned De Novo Generation',
      laymanTitle: 'Inventing Brand New Medicines from Scratch',
      desc: 'ProtCond-VAE and pocket-conditioned 3D flow matching models sample novel, drug-like small molecules directly inside the protein binding cavity, optimized for complementary charge and shape.',
      laymanDesc: 'Instead of searching through a warehouse of existing chemicals, the AI invents brand-new molecules that have never existed before, custom-tailored to fit neatly inside the target protein lock.',
      analogy: 'A 3D printer that custom-sculpts a key inside the lock so that every notch matches perfectly.',
      formulaOrTech: 'ProtCond-VAE Loss: L_ELBO = -E[log p_theta(x|z, c)] + beta * D_KL(q_phi(z|x, c) || p(z))'
    },
    {
      num: '07',
      title: 'Physics-Informed Solvation & Strain Scoring',
      laymanTitle: 'Double-Checking Real-World Physics',
      desc: 'Semi-empirical electrostatic solvation energy, Lennard-Jones van der Waals contacts, and internal ligand torsional strain penalties preventing energetically implausible conformations.',
      laymanDesc: 'Even if a molecule looks nice to an AI, real physics must agree. We calculate whether the molecule dissolves naturally in water, whether its electrical charges attract the protein, and whether it bends too tightly.',
      analogy: 'An aeronautical wind tunnel testing whether an aircraft design can actually fly without falling apart.',
      formulaOrTech: 'Binding Free Energy: Delta G_bind ~ Delta E_MM + Delta G_solv - T Delta S_conf'
    },
    {
      num: '08',
      title: 'Bayesian Multi-Objective Ranking (MPO)',
      laymanTitle: 'Balancing Potency, Safety, and Synthesis',
      desc: 'Derringer-Suich geometric desirability functions simultaneously weighting predicted potency, QED drug-likeness, synthetic accessibility proxy (SA), and ADMET safety profiles on the Pareto frontier.',
      laymanDesc: 'A great drug cannot just kill diseased cells; it also needs to dissolve in blood, avoid harming the heart, and be practical for chemists to manufacture. We score all these requirements together.',
      analogy: 'Selecting a decathlon champion who excels across sprinting, hurdles, jumping, and endurance rather than just one event.',
      formulaOrTech: 'Desirability Index: D = ( prod_{i=1}^K d_i(y_i)^{w_i} )^{1 / sum w_i}'
    },
    {
      num: '09',
      title: 'Active Learning (BALD Epistemic Uncertainty)',
      laymanTitle: 'The AI Knowing What It Does Not Know',
      desc: 'Bayesian Active Learning by Disagreement (BALD) quantifying epistemic model uncertainty across unlabelled compound libraries, routing high-value experiments to wet-lab synthesis queues.',
      laymanDesc: 'The AI recognizes its own blind spots. Instead of pretending to be sure, it picks the 5 molecules it is most uncertain about and asks human scientists to test them in a laboratory, making the entire platform smarter.',
      analogy: 'A smart student who studies the hardest practice questions they got wrong to rapidly master the subject.',
      formulaOrTech: 'BALD Metric: I(y; W | x, D) = H(y | x, D) - E_{p(W|D)}[ H(y | x, W) ]'
    },
    {
      num: '10',
      title: 'Digital Human Twin PBPK Simulation',
      laymanTitle: 'Simulating the Pill Journey Through the Body',
      desc: 'Whole-body 5-compartment physiological pharmacokinetic (PBPK) simulation solving coupled differential equations across bloodstream, liver, brain, kidneys, and target tissue.',
      laymanDesc: 'We simulate what happens when a virtual human takes the medicine: how it gets absorbed into the bloodstream, whether it crosses into the brain, how the liver breaks it down, and how fast the kidneys clear it.',
      analogy: 'A flight simulator testing an airplane through turbulence, storms, and crosswinds before it ever takes off.',
      formulaOrTech: 'Coupled PBPK: V_blood * (dC_blood / dt) = k_a * A_gut + sum Q_i * (C_i / K_{p,i}) - Q_total * C_blood'
    }
  ];

  return (
    <div className="w-full flex flex-col gap-10 text-white select-none">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e8702a] uppercase mb-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>End-to-End Methodology</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal font-sans tracking-tight text-white">
            How AETHER-RAMI Works
          </h2>
          <p className="text-sm text-white/60 font-sans mt-1 max-w-2xl">
            A comprehensive ten-stage pipeline uniting 3D geometric deep learning, evolutionary protein language models, de novo generation, and physiological simulation.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/5 border border-white/10">
          <button
            onClick={() => setViewMode('layman')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              viewMode === 'layman'
                ? 'bg-[#e8702a] text-black font-bold shadow-lg shadow-[#e8702a]/20'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Plain English (Layman Terms)</span>
          </button>
          <button
            onClick={() => setViewMode('technical')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              viewMode === 'technical'
                ? 'bg-white text-black font-bold shadow-lg shadow-white/20'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Binary className="w-3.5 h-3.5" />
            <span>Biophysical & Math Spec</span>
          </button>
        </div>
      </div>

      {/* Mode Callout Banner */}
      <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#e8702a]/10 border border-[#e8702a]/20 flex items-center justify-center text-[#e8702a]">
            {viewMode === 'layman' ? <BookOpen className="w-4 h-4" /> : <FlaskConical className="w-4 h-4" />}
          </div>
          <div>
            <div className="text-xs font-mono uppercase text-white/40">Active Explanation Mode</div>
            <div className="text-sm font-medium text-white">
              {viewMode === 'layman'
                ? 'Explaining every step simply with real-world analogies for students and non-specialists'
                : 'Displaying exact mathematical formulations, coordinate loss functions, and biophysical algorithms'}
            </div>
          </div>
        </div>
        <span className="hidden sm:inline-block font-mono text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          10 Verification Stages Active
        </span>
      </div>

      {/* 10-Stage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {methodologySections.map((sec) => (
          <div
            key={sec.num}
            className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between gap-4 group"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#e8702a] px-2.5 py-0.5 rounded-full bg-[#e8702a]/10 border border-[#e8702a]/20">
                  STAGE {sec.num}
                </span>
                <span className="text-[11px] font-mono text-white/40">AETHER-RAMI V10</span>
              </div>

              <h3 className="text-lg font-medium text-white">
                {viewMode === 'layman' ? sec.laymanTitle : sec.title}
              </h3>

              <p className="text-xs text-white/75 font-sans leading-relaxed">
                {viewMode === 'layman' ? sec.laymanDesc : sec.desc}
              </p>
            </div>

            {/* Bottom Card Context */}
            {viewMode === 'layman' ? (
              <div className="p-3 rounded-2xl bg-black/40 border border-white/5 flex flex-col gap-1">
                <span className="text-[10px] font-mono text-[#e8702a] uppercase font-bold">Real-World Analogy:</span>
                <span className="text-xs text-white/60 font-sans italic">{sec.analogy}</span>
              </div>
            ) : (
              <div className="p-3 rounded-2xl bg-black/60 border border-white/10 font-mono text-[11px] text-emerald-400/90 overflow-x-auto whitespace-pre">
                {sec.formulaOrTech}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* De Novo Deep Dive Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-br from-white/[0.04] to-transparent border border-white/10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xl font-medium text-white">De Novo Generative Engine Deep Dive</h4>
              <p className="text-xs text-white/60 font-sans mt-0.5">
                How ProtCond-VAE, 3D Flow Matching, and SELFIES synthesize brand new drugs
              </p>
            </div>
          </div>
          <span className="font-mono text-xs text-purple-300 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 w-fit">
            Generative Architecture
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-black/30 border border-white/5 flex flex-col gap-2">
            <div className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
              <span>100% Valid SELFIES</span>
            </div>
            <p className="text-xs text-white/60 font-sans leading-relaxed">
              Eliminates synthetically broken strings. Every token generated by the model represents a chemically valid Lewis structure with proper valence rules.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-black/30 border border-white/5 flex flex-col gap-2">
            <div className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
              <span>Pocket-Conditioned Latent Prior</span>
            </div>
            <p className="text-xs text-white/60 font-sans leading-relaxed">
              Samples are drawn conditioned directly on the 480d ESM-2 biological embedding of the 10 Ångström target pocket, focusing only on complementary chemical spaces.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-black/30 border border-white/5 flex flex-col gap-2">
            <div className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
              <span>Retrosynthetic Feasibility</span>
            </div>
            <p className="text-xs text-white/60 font-sans leading-relaxed">
              BRICS fragment decomposition breaks generated backbones into verified organic building blocks with defined synthesis pathways (Buchwald, Suzuki, amide coupling).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
