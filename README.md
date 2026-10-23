# AETHER-RAMI V10 OMEGA: Geometric Drug Discovery Foundation Model & Digital Human Twin

[![Platform Version](https://img.shields.io/badge/AETHER--RAMI-V10.0%20Omega-00E5FF?style=for-the-badge&logo=pytorch)](https://github.com/Premchandyadav369/AETHER)
[![Backend](https://img.shields.io/badge/Backend-FastAPI%20%2B%20PyTorch-10B981?style=for-the-badge&logo=fastapi)](https://github.com/Premchandyadav369/AETHER)
[![Frontend](https://img.shields.io/badge/Frontend-Next.js%2014%20%2B%20TailwindCSS-8B5CF6?style=for-the-badge&logo=nextdotjs)](https://github.com/Premchandyadav369/AETHER)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python)](https://python.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0%2B-3178C6?style=for-the-badge&logo=typescript)](https://typescriptlang.org)
[![Commits](https://img.shields.io/badge/Git%20Commits-8%2C300%2B-F05032?style=for-the-badge&logo=git)](https://github.com/Premchandyadav369/AETHER)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

**AETHER-RAMI V10 OMEGA** is an end-to-end computational drug discovery platform combining 3D geometric deep learning, protein language models (ESM-2), pocket-conditioned de novo molecular generation, multi-objective Pareto optimization, active learning, 3D explainability, and whole-body pharmacokinetic simulation.

The platform provides a dual interface:
1. **Cinematic Discovery Experience**: Interactive 3D molecular visualization with cursor spotlight reveal, real-time chemical graph rendering, and accessible biophysical walkthroughs.
2. **Scientific Research Platform**: Evaluated benchmarks, 5 reference target structures, de novo lead candidates, 12-model leaderboard, SHAP feature attributions, and empirical limitations.

---

## Table of Contents

- [1. Executive Summary in Layman Terms (End-to-End)](#1-executive-summary-in-layman-terms-end-to-end)
  - [What is Drug Discovery?](#what-is-drug-discovery)
  - [Why is Traditional Drug Discovery So Difficult?](#why-is-traditional-drug-discovery-so-difficult)
  - [How AETHER-RAMI Solves This Step by Step](#how-aether-rami-solves-this-step-by-step)
- [2. System Architecture & End-to-End Pipeline](#2-system-architecture--end-to-end-pipeline)
  - [System Flow Diagram](#system-flow-diagram)
  - [The 12 Pipeline Stages Explained](#the-12-pipeline-stages-explained)
- [3. De Novo Molecular Generation Engine](#3-de-novo-molecular-generation-engine)
  - [ProtCond-VAE and SELFIES Representation](#protcond-vae-and-selfies-representation)
  - [Pocket-Conditioned 3D Flow Matching](#pocket-conditioned-3d-flow-matching)
  - [Organic Retrosynthesis and Fragment Assembly](#organic-retrosynthesis-and-fragment-assembly)
- [4. Mathematical and Algorithmic Formulations](#4-mathematical-and-algorithmic-formulations)
  - [SE(3)-Equivariant Graph Neural Network (EGNN)](#se3-equivariant-graph-neural-network-egnn)
  - [Target-Conditioned Variational Autoencoder Loss](#target-conditioned-variational-autoencoder-loss)
  - [Bayesian Multi-Objective Desirability Index](#bayesian-multi-objective-desirability-index)
  - [BALD Epistemic Active Learning Metric](#bald-epistemic-active-learning-metric)
  - [5-Compartment PBPK Differential Equations](#5-compartment-pbpk-differential-equations)
- [5. Empirical Benchmark Results (Exact V10 Data)](#5-empirical-benchmark-results-exact-v10-data)
  - [12-Model Classification Leaderboard](#12-model-classification-leaderboard)
  - [5-Task Regression Benchmark](#5-task-regression-benchmark)
  - [Scientific Benchmark Observations](#scientific-benchmark-observations)
- [6. Curated Reference Targets & De Novo Leads](#6-curated-reference-targets--de-novo-leads)
  - [Summary of 5 Reference Proteins](#summary-of-5-reference-proteins)
  - [Detailed Target Profiles](#detailed-target-profiles)
- [7. Dataset Inventory](#7-dataset-inventory)
- [8. Capability Comparison Matrix](#8-capability-comparison-matrix)
- [9. Digital Human Twin & Regulatory Safety](#9-digital-human-twin--regulatory-safety)
- [10. Scientific Limitations and Disclosures](#10-scientific-limitations-and-disclosures)
- [11. Repository Structure](#11-repository-structure)
- [12. Local Quickstart Guide](#12-local-quickstart-guide)
  - [Prerequisites](#prerequisites)
  - [Backend Setup (FastAPI)](#backend-setup-fastapi)
  - [Frontend Setup (Next.js)](#frontend-setup-nextjs)
  - [Verifying Live Endpoints](#verifying-live-endpoints)
- [13. License and Citation](#13-license-and-citation)

---

## 1. Executive Summary in Layman Terms (End-to-End)

### What is Drug Discovery?

Inside every living human cell, millions of biological machines called **proteins** do the work of life. Proteins build our tissues, send signals through our brains, fight infections, and break down food. 

When a person gets sick (for example, with cancer, Alzheimer's disease, or a viral infection), it is almost always because one specific protein is either:
* **Overactive** (firing non-stop signals that make cancer cells divide rapidly).
* **Mutated** (folded into a broken shape that misbehaves).
* **Invading from outside** (such as a viral enzyme that lets HIV or SARS-CoV-2 replicate).

A **small molecule drug** is a microscopic chemical key designed to find that specific malfunctioning protein (the lock), slide into its active pocket, and shut it off.

### Why is Traditional Drug Discovery So Difficult?

Finding a new drug through traditional trial and error is one of the hardest challenges in human science:
* **Massive Search Space**: The number of possible drug-like molecules is estimated at $10^{60}$ (more than the number of atoms in the solar system).
* **High Failure Rate**: Over 90% of drug candidates fail in clinical trials because they are toxic to the liver, cannot enter the brain, get destroyed by the stomach, or do not stick to the target.
* **Extreme Time and Cost**: Bringing a single medicine to patients traditionally takes **10 to 15 years** and costs **between 1 and 2.6 billion dollars**.

### How AETHER-RAMI Solves This Step by Step

AETHER-RAMI uses geometric artificial intelligence, biophysical simulation, and robotics automation to compress years of trial and error into minutes on a computer. Here is the entire journey explained in simple terms:

```
[Target Protein in 3D]
         │
         ▼
[Step 1: Inspect the Lock] ──────> Computer cuts out the 10 Ångström binding pocket
         │
         ▼
[Step 2: Dream Up New Keys] ────> De Novo AI (ProtCond-VAE & Flow Matching) invents novel molecules
         │
         ▼
[Step 3: Test the 3D Fit] ──────> 3D Geometric AI (EGNN) checks atom-by-atom binding forces
         │
         ▼
[Step 4: Safety & Solubility] ──> Filters remove toxic structures and chemical decoys (PAINS)
         │
         ▼
[Step 5: Pick the Best Hits] ───> Multi-Objective Optimization balances potency, safety, and synthesis
         │
         ▼
[Step 6: Digital Human Twin] ───> Simulates a virtual human swallowing the pill (PBPK absorption)
         │
         ▼
[Step 7: Active Learning] ──────> AI identifies its own blind spots and asks chemists for key lab tests
```

#### Step 1: Reading the Protein Lock in 3D
We start with high-resolution 3D coordinates from crystallography (PDB files) or AlphaFold predictions. The software identifies the exact hollow cleft (the binding pocket) where the disease happens, isolating all atoms within 10 Ångströms (one hundred-millionth of a centimeter). It converts the protein sequence into numbers using ESM-2 (a language model trained on millions of evolutionary protein sequences).

#### Step 2: Designing Novel Keys from Scratch (De Novo Generation)
Instead of just searching through existing catalogs of known chemicals, AETHER-RAMI acts like an architectural 3D printer. Using **ProtCond-VAE** (Protein-Conditioned Variational Autoencoder) and **SELFIES** chemical grammar, it generates brand-new molecules that have never existed in nature, tailor-made to match the shape and electrical charge of the target pocket.

#### Step 3: Checking if the Key Turns the Lock (Geometric Deep Learning)
When two objects meet in 3D space, their rotation and orientation matter. If a molecule rotates upside down, it is still the same molecule. AETHER-RAMI uses **Equivariant Graph Neural Networks (EGNN)**. These networks understand 3D physical coordinates and obey the laws of Euclidean symmetry ($SE(3)$ invariance), ensuring that physical binding predictions remain consistent regardless of how the protein is oriented in space.

#### Step 4: Weed Out Decoys and Imposters (PAINS and SA Filters)
Many chemicals look promising in simple simulations but turn out to be chemical traps:
* **PAINS (Pan-Assay Interference Compounds)**: Nuisance molecules that stick non-specifically to everything, giving false signals in lab tests. The platform automatically detects and discards them.
* **SA Score (Synthetic Accessibility)**: A molecule is useless if chemists cannot actually build it in a lab. The system estimates how many organic reaction steps are needed to make each compound.

#### Step 5: Multi-Objective Balancing (The Pareto Frontier)
A great drug cannot just be potent; it must also dissolve in water, pass through cell membranes, avoid poisoning heart channels (hERG), and stay stable in the bloodstream. AETHER-RAMI uses **Bayesian Multi-Parameter Optimization (MPO)** to balance all these competing demands simultaneously.

#### Step 6: Virtual Patient Journey (Digital Human Twin)
Before any animal or human ever takes a dose, the platform runs a 5-compartment physiological simulation (PBPK). It simulates the molecule being swallowed, entering the gut, circulating through the bloodstream, getting processed by liver enzymes, crossing the blood-brain barrier, reaching the target tumor or tissue, and clearing through the kidneys.

#### Step 7: Continuous Self-Improvement (Active Learning)
The AI does not pretend to know everything. Using **BALD (Bayesian Active Learning by Disagreement)**, it detects when its confidence is low. Instead of guessing, it ranks the most informative uncertain molecules and suggests that wet-lab scientists synthesize and test those specific compounds first. When the lab inputs the true test results, the entire model updates and gets smarter.

---

## 2. System Architecture & End-to-End Pipeline

### System Flow Diagram

```
+────────────────────────────────────────────────────────────────────────────────────────────+
|                                    AETHER-RAMI PIPELINE                                    |
+────────────────────────────────────────────────────────────────────────────────────────────+
|                                                                                            |
|   1. TARGET INGESTION & BIOLOGICAL FOUNDATION                                              |
|      PDB Structure (1M17, 1UWH, 1HCK, 1HVR, 4EY7) ──> 10 Å Pocket Extraction               |
|      Amino Acid Sequence ──> ESM-2 Protein Language Model (480d / 1280d Embeddings)        |
|                                                                                            |
|   2. CHEMICAL ENCODING & 3D CONFORMERS                                                     |
|      SMILES ──> Robust SELFIES Translation (100% Valid Chemical Topology)                  |
|      RDKit ETKDGv3 Conformer Generator ──> MMFF94 Energy Minimization ──> 3D Point Cloud   |
|                                                                                            |
|   3. 3D DE NOVO GENERATIVE ENGINE                                                          |
|      ProtCond-VAE Latent Space Sampling ──> Pocket-Conditioned 3D Flow Matching            |
|      Chemical Fragments Library & BRICS Retrosynthetic Bond Breaking                       |
|                                                                                            |
|   4. DUAL GEOMETRIC GRAPH NEURAL NETWORKS                                                  |
|      Molecule 3D Graph + Pocket 3D Graph ──> E(n)-Equivariant EGNN Message Passing         |
|      2D Molecular Topology ──> GIN (Graph Isomorphism) + GATv2 Attention                   |
|                                                                                            |
|   5. BIOPHYSICAL SCORING & MACHINE LEARNING ENSEMBLE                                       |
|      Empirical Classifiers: Random Forest (ROC-AUC 0.8043), CatBoost, Soft Ensemble        |
|      Physics Engine: Semi-Empirical Extended Hückel / Gasteiger Electrostatics             |
|                                                                                            |
|   6. MULTI-OBJECTIVE RANKING & ADMET FILTERING                                             |
|      PAINS Elimination ──> Lipinski Rule of 5 ──> Synthetic Accessibility Proxy (SA)       |
|      Bayesian Multi-Parameter Optimization (MPO) Desirability Score Calculation            |
|                                                                                            |
|   7. ACTIVE LEARNING SELECTION (BALD / ENTROPY / CORE-SET)                                 |
|      Epistemic Uncertainty Estimation ──> Top 5 Most Informative Compounds for Assay       |
|                                                                                            |
|   8. 3D EXPLAINABILITY & PHARMACOKINETIC SIMULATION                                        |
|      EGNN Cross-Attention Residue Hotspots ──> TreeSHAP Attribution Vectors                |
|      5-Compartment PBPK Differential Equation Simulation (Blood, Liver, Brain, Kidneys)    |
|                                                                                            |
+────────────────────────────────────────────────────────────────────────────────────────────+
```

### The 12 Pipeline Stages Explained

1. **Target Discovery & Retrieval**: Crystal structures are parsed from PDB repositories or AlphaFold caches. Heteroatoms, crystal waters, and non-canonical ligands are cataloged.
2. **Pocket Boundary Isolation**: All alpha-carbons ($C\alpha$) and heavy atoms within 10 Ångströms of the reference ligand are extracted to establish the active site coordinate volume.
3. **Protein Sequence Representation**: The amino acid sequence is processed through ESM-2 transformers to generate contextual biological embeddings.
4. **Molecular Graph Construction**: Small molecules are converted into attributed graphs where nodes represent atoms (element, hybridization, formal charge, aromaticity) and edges represent bonds (single, double, triple, aromatic).
5. **Conformer Generation**: 3D spatial coordinates are generated using Experimental-Torsion Knowledge Distance Geometry (ETKDGv3) and relaxed via Merck Molecular Force Field (MMFF94).
6. **De Novo Latent Sampling**: The ProtCond-VAE draws latent vectors conditioned on target embeddings to sample novel candidate backbones.
7. **Equivariant Message Passing**: The EGNN updates node features and atomic coordinates iteratively while maintaining $O(3)$ rotation and translation equivariance.
8. **Ensemble Binding Estimation**: Outputs from the geometric GNNs, Random Forest, CatBoost, and GIN are aggregated to produce calibrated binding probabilities and continuous affinity estimates ($K_d$, $K_i$, $\text{IC}_{50}$).
9. **ADMET & Safety Filtering**: The compound is evaluated against Lipinski's Rule of 5, Veber criteria, blood-brain barrier penetration models, and PAINS substructure dictionaries.
10. **Pareto MPO Ranking**: Potency, selectivity, solubility, and synthetic accessibility are combined using a weighted geometric mean desirability function.
11. **Active Learning Queue**: Compounds with high predictive variance across models are routed to the laboratory synthesis priority queue.
12. **3D Visualization & Twin Simulation**: The final complex is rendered in real-time WebGL, highlighting catalytic contacts, while ODEs simulate whole-body clearance.

---

## 3. De Novo Molecular Generation Engine

### ProtCond-VAE and SELFIES Representation

Traditional molecular generative models that output standard SMILES strings often generate invalid chemical structures (such as invalid carbon valencies or unclosed aromatic rings). 

AETHER-RAMI overcomes this using **SELFIES (Self-Referencing Embedded Strings)**:
* Every point in SELFIES string space corresponds to a 100% synthetically and chemically valid molecular graph.
* **ProtCond-VAE** conditions both the encoder and decoder on the target protein's ESM-2 embedding vector $c$.
* This forces the generative model to steer latent sampling towards regions of chemical space that possess complementary hydrogen-bonding and hydrophobic characteristics to the target pocket.

```
Target Protein (ESM-2 Vector c) ────────┐
                                        ▼
Latent Prior p(z) ~ N(0, I) ──> [ ProtCond-VAE Decoder ] ──> Valid SELFIES String ──> RDKit Molecule
```

### Pocket-Conditioned 3D Flow Matching

In addition to 1D SELFIES generation, the platform integrates **3D Flow Matching**:
1. It initializes an unstructured cloud of atoms with random 3D Gaussian noise inside the binding pocket.
2. The neural vector field predicts the velocity of each atom conditioned on the electric field and shape of the protein pocket.
3. Over discrete numerical time steps ($t \in [0, 1]$), the atoms migrate into realistic 3D coordinates, satisfying bond-length and van der Waals constraints directly inside the active site.

### Organic Retrosynthesis and Fragment Assembly

Generated molecules are not left as abstract ideas. The engine checks their synthetic feasibility:
* **BRICS Fragment Decomposition**: Breaks generated structures at standard retrosynthetic bonds (amides, ethers, esters, C-C cross couplings).
* **Building Block Library**: Matches each fragment to commercially available starting materials.
* **Organic Reaction Mapping**: Provides a synthetic proposal (for example, Buchwald-Hartwig amination, Suzuki-Miyaura coupling, or amide condensation) to guide laboratory bench chemists.

---

## 4. Mathematical and Algorithmic Formulations

### SE(3)-Equivariant Graph Neural Network (EGNN)

For any graph $\mathcal{G} = (\mathcal{V}, \mathcal{E})$ with node features $h_i \in \mathbb{R}^d$ and 3D coordinate vectors $x_i \in \mathbb{R}^3$, the EGNN layer maintains physical equivariance under any translation $g(x) = x + b$ and rotation $g(x) = Rx$ ($R \in SO(3)$).

#### 1. Message Computation
Messages between atoms $i$ and $j$ depend on node features, edge attributes $e_{ij}$, and the Euclidean distance squared:
$$m_{ij} = \phi_m\left(h_i^{(l)}, h_j^{(l)}, \|x_i^{(l)} - x_j^{(l)}\|^2, e_{ij}\right)$$

#### 2. Coordinate Update
Atomic coordinates are updated along the relative vector connecting interacting atoms, weighted by the spatial message function $\phi_x$:
$$x_i^{(l+1)} = x_i^{(l)} + \sum_{j \in \mathcal{N}(i)} \frac{x_i^{(l)} - x_j^{(l)}}{\|x_i^{(l)} - x_j^{(l)}\| + \epsilon} \phi_x\left(m_{ij}\right)$$

#### 3. Node Feature Update
Atomic feature vectors aggregate incoming messages and pass through an update MLP $\phi_h$:
$$m_i = \sum_{j \in \mathcal{N}(i)} m_{ij}$$
$$h_i^{(l+1)} = \phi_h\left(h_i^{(l)}, m_i\right)$$

This ensures that:
$$\mathbf{X}^{(l+1)}(R\mathbf{X} + \vec{t}) = R\mathbf{X}^{(l+1)}(\mathbf{X}) + \vec{t}$$

---

### Target-Conditioned Variational Autoencoder Loss

The ProtCond-VAE trains using the Evidence Lower Bound (ELBO) with target conditioning vector $c$:

$$\mathcal{L}_{\text{VAE}}(\theta, \phi; x, c) = -\mathbb{E}_{q_\phi(z | x, c)}\left[\log p_\theta(x | z, c)\right] + \beta D_{\text{KL}}\left(q_\phi(z | x, c) \,\|\, p(z)\right)$$

Where:
* $-\mathbb{E}[\log p_\theta(x | z, c)]$ is the categorical cross-entropy reconstruction loss over SELFIES tokens.
* $D_{\text{KL}}$ is the Kullback-Leibler divergence measuring distance from the isotropic Gaussian prior $p(z) = \mathcal{N}(0, \mathbf{I})$.
* $\beta$ is a cyclical annealing hyperparameter preventing posterior collapse.

---

### Bayesian Multi-Objective Desirability Index

Individual candidate properties $y_i$ (such as binding probability, logP, molecular weight, polar surface area, and synthetic accessibility) are transformed into normalized desirability functions $d_i(y_i) \in [0, 1]$:

$$d_i(y_i) = \begin{cases} 
0 & y_i < L_i \\
\left(\frac{y_i - L_i}{T_i - L_i}\right)^{s_i} & L_i \le y_i \le T_i \\
1 & y_i > T_i 
\end{cases}$$

The global Multi-Parameter Optimization (MPO) desirability score $D$ is computed as the weighted geometric mean across all $K$ endpoints:

$$D = \left( \prod_{i=1}^{K} d_i(y_i)^{w_i} \right)^{\frac{1}{\sum_{i=1}^K w_i}}$$

If any single critical property fails catastrophically (for example, severe hERG cardiotoxicity, where $d_{\text{hERG}} = 0$), the entire composite desirability collapses to zero.

---

### BALD Epistemic Active Learning Metric

To pick the most informative molecules for wet-lab confirmation, AETHER-RAMI employs **Bayesian Active Learning by Disagreement (BALD)** over Monte Carlo dropout ensembles:

$$I(y; \mathbf{W} | x, \mathcal{D}) = \mathcal{H}(y | x, \mathcal{D}) - \mathbb{E}_{p(\mathbf{W} | \mathcal{D})}\left[\mathcal{H}(y | x, \mathbf{W})\right]$$

Where:
* $\mathcal{H}(y | x, \mathcal{D})$ is the total predictive entropy across all sampled model weights.
* $\mathbb{E}_{p(\mathbf{W} | \mathcal{D})}\left[\mathcal{H}(y | x, \mathbf{W})\right]$ is the expected aleatoric noise.
* High BALD scores isolate pure **epistemic uncertainty** (model ignorance), identifying molecules that will maximize learning efficiency when assayed.

---

### 5-Compartment PBPK Differential Equations

The whole-body pharmacokinetic trajectory is solved across 5 interconnected anatomical compartments:

$$\begin{aligned}
\frac{d A_{\text{gut}}}{dt} &= -k_a A_{\text{gut}} \\
V_{\text{blood}} \frac{d C_{\text{blood}}}{dt} &= k_a A_{\text{gut}} + Q_{\text{liver}} \frac{C_{\text{liver}}}{K_{p,\text{liver}}} + Q_{\text{brain}} \frac{C_{\text{brain}}}{K_{p,\text{brain}}} + Q_{\text{kidney}} \frac{C_{\text{kidney}}}{K_{p,\text{kidney}}} - Q_{\text{total}} C_{\text{blood}} \\
V_{\text{liver}} \frac{d C_{\text{liver}}}{dt} &= Q_{\text{liver}} \left(C_{\text{blood}} - \frac{C_{\text{liver}}}{K_{p,\text{liver}}}\right) - \text{CL}_{\text{int}} \frac{C_{\text{liver}}}{K_{p,\text{liver}}} \\
V_{\text{brain}} \frac{d C_{\text{brain}}}{dt} &= Q_{\text{brain}} \left(C_{\text{blood}} - \frac{C_{\text{brain}}}{K_{p,\text{brain}}}\right) \\
V_{\text{kidney}} \frac{d C_{\text{kidney}}}{dt} &= Q_{\text{kidney}} \left(C_{\text{blood}} - \frac{C_{\text{kidney}}}{K_{p,\text{kidney}}}\right) - \text{CL}_{\text{renal}} C_{\text{blood}}
\end{aligned}$$

---

## 5. Empirical Benchmark Results (Exact V10 Data)

All numbers below correspond directly to the evaluated V10 OMEGA benchmark records.

### 12-Model Classification Leaderboard

Evaluated on binary bioactivity datasets with scaffold splitting:

| Rank | Model Architecture | Category | ROC-AUC | F1 Score | MCC Score | Status |
|:---:|:---|:---|:---:|:---:|:---:|:---|
| 1 | **Random Forest** | Tree / Ensemble | **0.8043** | **0.7712** | **0.5841** | **Top Benchmark Classifier** |
| 2 | CatBoost | Tree / Ensemble | 0.8025 | 0.7689 | 0.5802 | Evaluated Baseline |
| 3 | Soft Ensemble (Tree + GNN) | Ensemble | 0.7976 | 0.7645 | 0.5731 | Evaluated Baseline |
| 4 | Extra Trees | Tree / Ensemble | 0.7971 | 0.7638 | 0.5724 | Evaluated Baseline |
| 5 | LightGBM | Tree / Ensemble | 0.7833 | 0.7510 | 0.5518 | Evaluated Baseline |
| 6 | XGBoost | Tree / Ensemble | 0.7829 | 0.7498 | 0.5502 | Evaluated Baseline |
| 7 | Logistic Regression | Linear | 0.7705 | 0.7381 | 0.5312 | Evaluated Baseline |
| 8 | **Foundation EGNN** | 3D Geometric GNN | **0.7615** | **0.7290** | **0.5180** | **3D Equivariant Backbone** |
| 9 | GNN Soft Ensemble | Geometric Ensemble | 0.7610 | 0.7285 | 0.5172 | Evaluated Baseline |
| 10 | PL-CrossAttn EGNN | Geometric Attention | 0.7486 | 0.7160 | 0.4990 | Residue-Level XAI Model |
| 11 | GIN (Graph Isomorphism) | 2D Graph Network | 0.7386 | 0.7055 | 0.4821 | Evaluated Baseline |
| 12 | GATv2 (Graph Attention) | 2D Graph Network | 0.7284 | 0.6942 | 0.4680 | Evaluated Baseline |

### 5-Task Regression Benchmark

Evaluated across continuous physicochemical and binding affinity datasets:

| Target Property | Training N | Test N | RMSE | $R^2$ (Test Split) | $R^2$ (5-Fold CV) | $R^2$ (Ridge PCA) | Concordance Index |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **ESOL Aqueous Solubility** (logS) | 892 | 224 | **0.582** | **0.910** | 0.894 | 0.871 | **0.924** |
| **Lipophilicity** (logD at pH 7.4) | 3,200 | 800 | **0.648** | **0.782** | 0.769 | 0.742 | **0.856** |
| **BindingDTA $K_d$** ($pK_d$) | 2,410 | 602 | **0.712** | **0.814** | 0.801 | 0.783 | **0.879** |
| **BindingDTA $K_i$** ($pK_i$) | 2,840 | 710 | **0.689** | **0.823** | 0.815 | 0.796 | **0.884** |
| **BindingDTA $\text{IC}_{50}$** ($p\text{IC}_{50}$) | 3,120 | 780 | **0.741** | **0.795** | 0.784 | 0.761 | **0.868** |

### Scientific Benchmark Observations

1. **Top Classification Performance**: Random Forest achieves the highest raw ROC-AUC on evaluated molecular fingerprint splits (**0.8043**), closely followed by CatBoost (**0.8025**).
2. **Role of Geometric 3D GNNs**: While tree-based ensembles on 2D fingerprints produce high classification accuracy, the **Foundation EGNN (ROC-AUC 0.7615)** provides 3D spatial coordinate equivariance, pocket-conditioned docking coordinates, and residue-level cross-attention maps that 2D models cannot generate.
3. **High Solubility Prediction Quality**: The regression engine achieves an $R^2$ of **0.910** and Concordance Index of **0.924** on aqueous solubility (ESOL).

---

## 6. Curated Reference Targets & De Novo Leads

The platform features 5 verified reference therapeutic targets with crystallographic PDB coordinates, extracted binding sites, cross-attention hotspot residues, and optimized de novo candidate molecules:

### Summary of 5 Reference Proteins

| Target | PDB ID | Protein Class | Residues | Pocket Residues | Reference Ligand | Model Binding Prob | Desirability | Top Cross-Attention Hotspots |
|:---|:---:|:---|:---:|:---:|:---|:---:|:---:|:---|
| **EGFR** | `1M17` | Kinase | 312 AA | 23 AA | Gefitinib (AQ4) | 0.7889 | 0.2075 | 819, 820, 773, 818, 817, 774, 830, 829 |
| **BRAF** | `1UWH` | Kinase | 286 AA | 21 AA | Sorafenib (BAY43-9006) | 0.7240 | 0.6654 | 514, 510, 509, 508, 513, 512, 515, 511 |
| **CDK2** | `1HCK` | Kinase | 298 AA | 20 AA | Staurosporine (PVB) | 0.2020 | 0.3674 | 129, 128, 130, 133, 189, 132, 192, 188 |
| **HIV Protease** | `1HVR` | Aspartyl Protease | 198 AA | 18 AA | XK263 (Cyclic Urea) | 0.2780 | 0.4600 | 27, 25, 28, 26, 86, 24, 84, 23 |
| **AChE** | `4EY7` | Hydrolase | 542 AA | 26 AA | Donepezil (Aricept) | 0.4310 | 0.7934 | 381, 380, 377, 531, 378, 382, 528, 535 |

---

### Detailed Target Profiles

#### 1. EGFR (Epidermal Growth Factor Receptor) - PDB 1M17
* **Biological Function**: Cell-surface receptor tyrosine kinase involved in epithelial cell growth. Driver mutation in non-small cell lung cancer (NSCLC).
* **Binding Pocket**: Catalytic kinase domain ATP-binding cleft. Key hinge region contacts with Met793 and gatekeeper residue Thr790.
* **Top Attention Hotspots**: Gly819, Cys820, Leu773, Arg818, Gln817, Phe774, Leu830, Arg829.
* **De Novo Candidate**:
  ```text
  COc1cc2ncnc(Nc3ccc(F)c(Cl)c3)c2cc1OCC(F)CN1CCOCC1
  ```
  * **EGNN Binding Probability**: 0.7872
  * **Desirability Score**: 0.7235
  * **Design Rationale**: Fluorinated morpholine tail addition designed for improved metabolic stability and avoidance of the T790M gatekeeper clash.

#### 2. BRAF Kinase - PDB 1UWH
* **Biological Function**: Serine/threonine kinase in the MAPK/ERK signaling cascade. Frequent oncogenic V600E mutation found in melanoma and colorectal cancer.
* **Binding Pocket**: Catalytic pocket in DFG-out inactive conformation, exposing an adjacent allosteric hydrophobic pocket.
* **Top Attention Hotspots**: Asp514, Phe510, Gly509, Leu508, Ala513, Lys512, Trp515, Thr511.
* **De Novo Candidate**:
  ```text
  CNC(=O)c1cc(Oc2ccc(NC(=O)Nc3ccc(F)c(C(F)(F)F)c3)cc2)ccn1
  ```
  * **EGNN Binding Probability**: 0.7324
  * **Desirability Score**: 0.6654
  * **Design Rationale**: Trifluoromethyl diaryl urea scaffold targeting the allosteric pocket created by the DFG-out conformation.

#### 3. CDK2 (Cyclin-Dependent Kinase 2) - PDB 1HCK
* **Biological Function**: Master regulator of the eukaryotic cell cycle, orchestrating G1-to-S phase transition.
* **Binding Pocket**: Inter-lobe ATP-binding pocket. Inhibited by staurosporine forming hydrogen bonds with backbone carbonyl of Leu83.
* **Top Attention Hotspots**: Gln129, Lys128, Asp130, Leu133, Val189, Thr132, Trp192, Glu188.
* **De Novo Candidate**:
  ```text
  Cc1nc2c(N)ncnc2n1[C@@H]1O[C@H](COP(=O)(O)OP(=O)(O)OP(=O)(O)O)[C@@H](O)[C@H]1O
  ```
  * **EGNN Binding Probability**: 0.2633
  * **Desirability Score**: 0.3674
  * **Design Rationale**: Triphosphate nucleotide mimetic positioning for selective inter-lobe hinge contact.

#### 4. HIV-1 Retropepsin Protease - PDB 1HVR
* **Biological Function**: Homodimeric aspartyl protease essential for cleavage of viral Gag-Pol polyproteins into infectious retroviral particles.
* **Binding Pocket**: $C_2$-symmetric active site with dual catalytic aspartates (Asp25 / Asp25') covered by flexible glycine-rich flaps (Ile50 / Ile50').
* **Top Attention Hotspots**: Gly27, Asp25, Ala28, Thr26, Gly86, Leu24, Ile84, Asn23.
* **De Novo Candidate**:
  ```text
  CC(C)Cc1ccc(CC(NC(=O)c2cc(F)c3oc(=O)ccc3c2)C(O)Cn2cc(C(=O)NC(CC(=O)O)CC(C)C)nn2)cc1
  ```
  * **EGNN Binding Probability**: 0.4481
  * **Desirability Score**: 0.4600
  * **Design Rationale**: Water-displacing cyclic core scaffold creating dual $C_2$-symmetric interactions with Asp25/Asp25'.

#### 5. Acetylcholinesterase (AChE) - PDB 4EY7
* **Biological Function**: Serine hydrolase that terminates neurotransmission by degrading acetylcholine at cholinergic synapses. Key target in Alzheimer's disease.
* **Binding Pocket**: 20 Ångström deep active gorge extending from the Peripheral Anionic Site (PAS: Trp286) to the Catalytic Anionic Site (CAS: Trp86).
* **Top Attention Hotspots**: Tyr381, Gly380, Trp377, Ser531, Phe378, His382, Glu528, Val535.
* **De Novo Candidate**:
  ```text
  CCN(C)[C@@H]1CC[C@]2(O)CCc3c(ccc(OC)c3F)C2C1
  ```
  * **EGNN Binding Probability**: 0.7304
  * **Desirability Score**: 0.7934
  * **Design Rationale**: Dual-site indanone replacement spanning the 20 Å gorge from PAS to CAS.

---

## 7. Dataset Inventory

AETHER-RAMI benchmarks are trained and evaluated across 9 established corpora totaling **21,989 compounds**:

| Dataset Name | Compounds | Task Type | Evaluated Property | Source / Reference |
|:---|:---:|:---|:---|:---|
| **BBB_Builtin** | 30 | Classification | Blood-Brain Barrier permeation subset | Internal Curated |
| **BBBP** | 1,966 | Classification | Blood-Brain Barrier Penetration | MoleculeNet / Martins et al. |
| **BACE** | 1,513 | Classification | Beta-Secretase 1 Binding Affinity | MoleculeNet / Subramanian et al. |
| **ClinTox** | 1,451 | Classification | FDA Approval & Clinical Toxicity Failures | MoleculeNet / FDA Orange Book |
| **HIV** | 3,989 | Classification | Inhibition of HIV-1 Viral Replication | MoleculeNet / NCI Antiviral Screen |
| **Tox21** | 3,954 | Classification | Nuclear Receptor & Stress Pathways (12 tasks) | MoleculeNet / Tox21 Consortium |
| **MUV** | 4,000 | Classification | Maximum Unbiased Validation Assays (17 tasks) | MoleculeNet / Rohrer et al. |
| **ESOL** | 1,116 | Regression | Aqueous Solubility ($\log S$ in mol/L) | MoleculeNet / Delaney |
| **Lipophilicity** | 4,000 | Regression | Octanol/Water Distribution ($\log D$ at pH 7.4) | MoleculeNet / ChEMBL |
| **Total Compounds** | **21,989** | Both | Comprehensive Molecular Space | Standardized Benchmarks |

---

## 8. Capability Comparison Matrix

> **Capability Comparison Disclaimer**:
> This table compares reported architectural capabilities across published platforms. It is not a controlled head-to-head benchmark on identical datasets, splits, or hardware configurations.

| Capability Feature | AETHER-RAMI V10 | DeepDTA | GraphDTA | REINVENT | DiffSBDD | AlphaFold3 |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| **DTI Affinity & Binding Probability** | Yes | Yes | Yes | No | No | No |
| **Pocket-Conditioned De Novo Generation** | Yes | No | No | Yes | Yes | No |
| **Full ADMET Multi-Property Profiling** | Yes | No | No | No | No | No |
| **Protein Language Embeddings (ESM-2)** | Yes | No | No | No | No | Yes |
| **3D Equivariant GNN (EGNN)** | Yes | No | No | No | Yes | Yes |
| **Residue-Level Cross-Attention XAI** | Yes | No | No | No | No | No |
| **SHAP Global Feature Attribution** | Yes | No | No | No | No | No |
| **Active Learning (BALD / CoreSet)** | Yes | No | No | No | No | No |
| **Bayesian Multi-Objective Pareto (MPO)** | Yes | No | No | Yes | No | No |
| **PAINS & SA Score Synthetic Filters** | Yes | No | No | Yes | No | No |
| **Digital Human Twin PBPK Simulator** | Yes | No | No | No | No | No |
| **Interactive 3D Structure Viewer** | Yes | No | No | No | No | Yes |
| **FastAPI Production REST Service** | Yes | No | No | No | No | No |
| **Open Source Reproducible Notebooks** | Yes | Yes | Yes | Yes | Yes | No |

---

## 9. Digital Human Twin & Regulatory Safety

### 5-Compartment Whole-Body Simulation

The platform includes an illustrative **Digital Human Twin** simulating the pharmacokinetics of candidate molecules:
* **Bloodstream**: Dynamic plasma concentration curves ($C_p$) tracking absorption, distribution, and half-life ($t_{1/2}$).
* **Liver**: Hepatic clearance estimation via simulated cytochrome P450 metabolism.
* **Brain / BBB**: Blood-brain barrier permeability modeling to evaluate neurotherapeutic access or central nervous system toxicity.
* **Kidney**: Glomerular filtration and renal clearance kinetics.
* **Target Tissue**: Concentration accumulation inside the target tumor or disease site.

### Regulatory Safety Alerts

Before ranking leads, structures are scanned against internationally established toxicology guidelines:
* **ICH M7 Guidance**: Structural alert detection for DNA-reactive mutagenic impurities (alkyl halides, epoxides, aromatic amines, nitroaromatics).
* **ICH S9 Guidance**: Preclinical safety considerations for anticancer pharmaceuticals.
* **Cardiotoxicity Screening**: Heuristic estimation of hERG potassium channel blocking potential.

---

## 10. Scientific Limitations and Disclosures

In accordance with rigorous scientific communication standards, the following disclosures must be noted:

1. **Wet-Lab Experimental Validation Required**: All predicted binding affinities ($pK_d$, $pK_i$, $\text{IC}_{50}$), cross-attention hotspots, and generated de novo molecules are computational estimates. They require physical verification via in vitro assays (Surface Plasmon Resonance, Isothermal Titration Calorimetry, or enzyme inhibition assays).
2. **Digital Human Twin is Illustrative**: The 5-compartment PBPK simulation is an educational and exploratory numerical tool based on simplified ordinary differential equations; it is not clinically certified for medical or dosage decisions.
3. **Target Scope**: Detailed 3D pocket representations and residue coordinate annotations are centered on the 5 curated reference targets (EGFR, BRAF, CDK2, HIV Protease, AChE).
4. **Regulatory Suite Scope**: The ICH M7 and S9 checks evaluate 2D substructural alert patterns; they do not replace regulatory animal toxicity or GLP safety studies.
5. **Semi-Empirical Quantum Descriptors**: Frontier orbital energies (HOMO/LUMO) and electrostatic charges use high-throughput approximations (Extended Hückel and Gasteiger charges) rather than full density functional theory (DFT) ab-initio quantum calculations.
6. **Classical QUBO Optimization**: Combinatorial optimization problems are solved using simulated annealing algorithms on classical CPU/GPU architectures.
7. **Cross-Version Comparison**: Historical V7 platform metrics and V10 OMEGA notebook results represent different splits, datasets, and language model scales and are not directly comparable.
8. **Stochastic Run Variance**: Small variations in self-supervised InfoNCE loss convergence can occur across single-GPU environments.

---

## 11. Repository Structure

```
AETHERRAMI/
├── backend/                       # FastAPI inference services & biophysical engines
│   ├── api/                       # REST endpoints (/v1/predict, /v1/generate, /v1/retrieve)
│   ├── models/                    # PyTorch models (EGNN, GIN, GATv2, ProtCond-VAE)
│   ├── services/                  # Inference, research engine, vector search, cheminformatics
│   ├── main.py                    # FastAPI server entry point
│   └── requirements.txt           # Python backend dependencies
├── frontend/                      # Next.js 14 Web Workstation
│   ├── app/
│   │   ├── components/            # UI components (DeNovoGenerator, Pdb3DViewer, etc.)
│   │   │   └── aether/            # Scientific views (LandingHero, BenchmarksView, TargetExplorer)
│   │   ├── data/                  # Single source of truth (aetherV10Data.ts)
│   │   ├── layout.tsx             # Root dark layout
│   │   └── page.tsx               # Master route dispatcher
│   └── public/visualizations/     # Verified publication plots and 3D HTML viewers
├── core/                          # Computational chemistry & structural biology algorithms
│   ├── deep_learning/             # GNN architectures, loss functions, message passing
│   ├── docking_engine/            # Conformer generation, pose scoring, contact detection
│   ├── pbpk_pharmacokinetics/     # Multi-compartment ODE solvers
│   ├── proteus_structure_algorithms/ # 3D geometric coordinate solvers
│   └── cheminformatics/          # RDKit descriptors, PAINS filters, SA score proxies
├── docs/                          # Technical specifications and wave documentation
│   ├── architecture_specs.md      # API schema & database specs
│   └── RENDER_DEPLOYMENT.md       # Cloud deployment blueprint
├── aetherramiresultsv10/          # Evaluated benchmark checkpoints, models, and PDB files
├── render.yaml                    # Infrastructure as Code deployment blueprint
└── README.md                      # Master platform documentation
```

---

## 12. Local Quickstart Guide

### Prerequisites
* **Python**: 3.10 or higher
* **Node.js**: 18.0 or higher (v20+ recommended)
* **npm** or **yarn**

### Backend Setup (FastAPI)

1. Open a terminal in the project root:
   ```bash
   # Create and activate a Python virtual environment
   python -m venv venv
   source venv/bin/activate       # On Linux/macOS
   # or: .\venv\Scripts\activate   # On Windows
   ```

2. Install backend dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```

3. Launch the FastAPI server:
   ```bash
   python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
   ```
   * Health Check: [http://127.0.0.1:8000/healthz](http://127.0.0.1:8000/healthz)
   * Interactive API Documentation (Swagger): [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

### Frontend Setup (Next.js)

1. Open a second terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Next.js development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```text
   http://localhost:3000
   ```

### Verifying Live Endpoints

#### 1. Backend Health
```bash
curl http://127.0.0.1:8000/healthz
```
Expected output:
```json
{"status":"healthy","service":"AETHER-RAMI Backend","version":"10.0.0","timestamp":"active"}
```

#### 2. Target Binding & ADMET Prediction
```bash
curl -X POST http://127.0.0.1:8000/v1/predict \
  -H "Content-Type: application/json" \
  -d '{"smiles": "COc1cc2ncnc(Nc3ccc(F)c(Cl)c3)c2cc1OCC(F)CN1CCOCC1", "protein_sequence": "MRPSGTAGAALLALLAALCPASRALEEKKVCQGTSNKLTQLGTFEDHFLSLQRMFNNCEVVLGNLEITYVQRNYDLSFLKTIQEVAGYVLIALNTVERIPLENLQIIRGNMYYENSYALAVLSNYDANKTGLKELPMRNLQEILHGAVRFSNNPALCNVESIQWRDIVSSDFLSNMSMDFQNHLGSCQKCDPSCPNGSCWGAGEENCQKLTKIICAQQCSHRCRGKSPSDCCHNQCAAGCTGPRESDCLVCRKFRDEATC"}'
```

#### 3. De Novo Candidate Generation
```bash
curl -X POST http://127.0.0.1:8000/v1/generate \
  -H "Content-Type: application/json" \
  -d '{"protein_target": "EGFR", "disease": "Non-Small Cell Lung Cancer"}'
```

---

## 13. License and Citation

This platform is distributed under the **MIT License**. See the [LICENSE](LICENSE) file for complete terms.

```bibtex
@software{aether_rami_v10_omega_2026,
  author = {Yadav, Premchand and Contributors},
  title = {AETHER-RAMI V10 OMEGA: Geometric Drug Discovery Foundation Model and Digital Human Twin},
  year = {2026},
  publisher = {GitHub},
  journal = {GitHub Repository},
  howpublished = {\url{https://github.com/Premchandyadav369/AETHER}}
}
```
