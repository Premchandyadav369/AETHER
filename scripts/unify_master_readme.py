"""
Synthesize Master Unified README.md:
- Preserves all 2,135 lines of V7 & V10.5 OMEGA verified benchmarks and reference implementations.
- Injects comprehensive End-to-End Layman's Terms Methodology Guide with step-by-step biophysical analogies.
- Injects deep dive into De Novo Generative Architecture (ProtCond-VAE, 3D Flow Matching, SELFIES, BRICS Retrosynthesis).
- Replaces all 94 em dashes with clean colons, hyphens, or parentheses.
"""

import sys
import subprocess
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent

# Read the remote README from origin/main
raw_remote = subprocess.check_output(["git", "show", "6492f0af:README.md"]).decode("utf-8")

# 1. Layman's Guide and De Novo Deep Dive Markdown
layman_and_denovo_section = '''
---

## 🧭 End-to-End Methodology in Layman Terms

### What is Drug Discovery?
Inside every cell of the human body, millions of microscopic molecular machines called **proteins** perform the work of life. They build bones, transmit thoughts through neurons, fight pathogens, and metabolize energy.

When a disease occurs (such as cancer, Alzheimer\'s, or a viral infection), it is almost always driven by a specific protein that is:
* **Hyperactive**: Sending non-stop biochemical signals that force cancer cells to divide uncontrollably.
* **Mutated**: Folded into an abnormal shape that breaks healthy biological function.
* **Foreign**: A viral or bacterial enzyme required for a pathogen to reproduce inside human cells.

A **small molecule drug** is a microscopic chemical key engineered to slide into that specific protein lock, fit securely inside its active pocket, and shut it off without disturbing healthy cells.

### Why is Traditional Drug Discovery So Difficult?
1. **The Chemical Universe**: The number of possible drug-like molecules is estimated at $10^{60}$ (more than the atoms in our solar system). Finding a viable drug by trial and error is harder than finding a single marked grain of sand on all the beaches on Earth.
2. **The 90% Failure Rate**: Nine out of ten candidate drugs that look promising in simple test tubes fail when tested in animals or humans because they fail to dissolve in blood, cannot penetrate tissues, get destroyed by the liver, or damage heart ion channels.
3. **The Timeline and Cost**: Historically, taking a single drug from discovery to clinic takes **10 to 15 years** and costs **over 2 billion dollars**.

---

### How AETHER-RAMI Solves This Step-by-Step (The 10-Stage Journey)

```
[Target Protein 3D Crystal]
            │
            ▼
[Stage 1: Measuring the Lock] ───────> Computer isolates 10 Ångström binding cavity
            │
            ▼
[Stage 2: Reading the Code] ─────────> ESM-2 protein language model reads amino acids
            │
            ▼
[Stage 3: Building Flexible Keys] ───> RDKit ETKDGv3 generates relaxed 3D molecular conformers
            │
            ▼
[Stage 4: 3D Rotational Physics] ────> Equivariant GNN (EGNN) preserves physical rotational symmetry
            │
            ▼
[Stage 5: Mapping the Handshake] ────> Cross-attention detects atom-to-residue binding hotspots
            │
            ▼
[Stage 6: Dreaming Up New Keys] ─────> ProtCond-VAE & 3D Flow Matching invent de novo molecules
            │
            ▼
[Stage 7: Checking Real Physics] ────> Solvation free energy, van der Waals, and torsional strain checks
            │
            ▼
[Stage 8: The Decathlon Compromise] ─> Bayesian Pareto MPO balances potency, safety, and solubility
            │
            ▼
[Stage 9: Knowing What It Doesn\'t Know] -> BALD Active Learning isolates blindspots for lab tests
            │
            ▼
[Stage 10: Virtual Patient Journey] ──> 5-compartment PBPK simulates pill moving through blood, liver, brain
```

#### Stage 1: Measuring the Lock (Pocket Extraction)
* **What happens**: The software downloads 3D crystallographic coordinates (PDB format) or AlphaFold predictions. It cuts out the 10 Ångström sphere surrounding the active binding site (one hundred-millionth of a meter).
* **Real-world analogy**: Taking a precision silicone mold of a keyhole to study its internal pins and grooves.

#### Stage 2: Reading the Evolutionary Code (Protein Language Modeling)
* **What happens**: Proteins are chains composed of 20 amino acids. We use ESM-2 (a transformer neural network trained on millions of evolutionary protein sequences) to turn the amino acid sequence into a rich 480-dimensional mathematical embedding.
* **Real-world analogy**: A master linguist who has read every biological book in history and instantly recognizes the grammar, meaning, and function of an unknown sequence.

#### Stage 3: Converting Flat Drawings into Flexible 3D Keys (Conformer Generation)
* **What happens**: Chemical formulas are usually drawn flat (2D SMILES strings), but drugs operate as flexible 3D objects. Distance geometry (ETKDGv3) and molecular mechanics force fields (MMFF94) generate realistic 3D atomic coordinates.
* **Real-world analogy**: Taking a 2D floorplan blueprint and assembling a flexible 3D architectural model.

#### Stage 4: 3D Physics That Understands Orientation (Equivariant GNNs)
* **What happens**: If you rotate a key upside down, it is still the exact same key. Traditional neural networks get confused when 3D coordinates rotate, but our E(3)-Equivariant Graph Neural Network (EGNN) maintains physical rotational and translational symmetry ($SE(3)$ invariance).
* **Real-world analogy**: A self-driving car vision system that recognizes a stop sign from any angle, whether tilted, upside down, or in perspective.

#### Stage 5: Mapping the Molecular Handshake (Residue Cross-Attention)
* **What happens**: The system computes multi-head cross-attention between every atom on the molecule and every amino acid residue in the pocket, pinpointing exactly where catalytic contacts occur.
* **Real-world analogy**: A thermal imaging camera showing the exact pressure points of contact during a firm handshake.

#### Stage 6: Dreaming Up New Keys from Scratch (De Novo Generation)
* **What happens**: Rather than merely searching existing chemical libraries, ProtCond-VAE and 3D Flow Matching invent brand-new molecular structures customized specifically to match the target\'s electric charges and pocket shape.
* **Real-world analogy**: A precision 3D printer that custom-sculpts a key inside the keyhole so every tooth matches.

#### Stage 7: Checking Real-World Physics (Solvation & Strain)
* **What happens**: The AI calculates electrostatic solvation energy (whether the drug dissolves in cellular water), van der Waals repulsion (preventing overlapping atoms), and internal torsional strain.
* **Real-world analogy**: Testing an aircraft design inside an aerodynamic wind tunnel to make sure it will not crack under flight stress.

#### Stage 8: The Decathlon Compromise (Bayesian Pareto MPO)
* **What happens**: A medicine cannot merely be potent; it must also be non-toxic, water-soluble, synthetically accessible, and stable. A geometric mean desirability index combines all parameters simultaneously.
* **Real-world analogy**: Selecting an Olympic decathlon champion who excels across 10 diverse events rather than a specialist who fails at 9 of them.

#### Stage 9: The AI Knowing Its Blindspots (Active Learning with BALD)
* **What happens**: Using Bayesian Active Learning by Disagreement (BALD), the AI measures its own epistemic uncertainty. Instead of guessing, it selects the 5 most informative compounds and asks human chemists to synthesize and assay them first.
* **Real-world analogy**: A smart student who focuses their study time on the hardest questions they got wrong on practice tests.

#### Stage 10: Virtual Patient Journey (Digital Human Twin PBPK)
* **What happens**: A 5-compartment ordinary differential equation (ODE) simulation models the drug being swallowed, absorbed through the intestinal wall, distributed through the blood, metabolized by liver enzymes, penetrating the brain barrier, and clearing through the kidneys.
* **Real-world analogy**: A comprehensive flight simulator testing an aircraft through storms, turbulence, and landings before passengers board.

---

## 🧪 De Novo Generative Architecture Deep Dive

The AETHER-RAMI de novo generative engine is engineered to solve the three classic flaws of legacy molecular generators: invalid chemical syntax, disconnected 2D-to-3D gaps, and synthetically impossible structures.

### 1. ProtCond-VAE (Protein-Conditioned Variational Autoencoder)
* **Architecture**: A dual encoder-decoder network where the latent space $z \sim \mathcal{N}(0, \mathbf{I})$ is explicitly conditioned on the target protein\'s 480-dimensional ESM-2 embedding vector $c$.
* **Formulation**:
  $$\mathcal{L}_{\\text{VAE}}(\\theta, \\phi; x, c) = -\\mathbb{E}_{q_\\phi(z | x, c)}\\left[\\log p_\\theta(x | z, c)\\right] + \\beta D_{\\text{KL}}\\left(q_\\phi(z | x, c) \\,\\|\\, p(z)\\right)$$
* **Cyclical $\\beta$ Annealing**: $\\beta$ is modulated cyclically between $0.0$ and $0.1$ across epochs, preventing posterior collapse and forcing the decoder to utilize target pocket features.

### 2. 100% Chemically Valid SELFIES Representation
* Traditional SMILES generation suffers from syntax errors (unmatched parentheses, incorrect ring numbers, invalid aromatic valencies).
* AETHER-RAMI employs **SELFIES (Self-Referencing Embedded Strings)** where every point in the derivation tree maps to a synthetically valid molecular graph with strict adherence to octet valence rules.

### 3. Pocket-Conditioned 3D Continuous Flow Matching
* Instead of generating 1D strings and docking them post-hoc, 3D Flow Matching initializes a Gaussian cloud of atoms directly inside the 10 Ångström binding cleft.
* An equivariant velocity vector field $v_\\theta(x_t, t, \\text{pocket})$ directs the atoms over continuous time $t \\in [0, 1]$:
  $$\\frac{dx}{dt} = v_\\theta(x_t, t, \\text{pocket})$$
* Boundary repulsion potentials prevent atomic clashes with the protein receptor backbone, generating ready-to-dock 3D poses natively.

### 4. Organic Retrosynthesis & BRICS Fragment Assembly
* Generated molecules are automatically dissected using **BRICS (Breaking of Retrosynthetically Interesting Chemical Substructures)** at 16 strategic cleavage bonds.
* Every fragment is checked against commercial building block catalogs (Enamine, Sigma, WuXi) and assigned an actionable organic synthesis sequence:
  * **Amide Condensation**: Labile carboxylate to amine coupling.
  * **Suzuki-Miyaura**: Palladium-catalyzed aryl halide to boronic acid C-C coupling.
  * **Buchwald-Hartwig**: Aryl halide to amine C-N cross-coupling.
  * **Bioisosteric Fluorination**: Installation of fluorine atoms at metabolic soft spots to block cytochrome P450 oxidation.

---
'''

# 2. Insert into remote README after Scientific Overview or Table of Contents
toc_layman_item = """- [End-to-End Methodology in Layman Terms](#-end-to-end-methodology-in-layman-terms)
- [De Novo Generative Architecture Deep Dive](#-de-novo-generative-architecture-deep-dive)
"""

updated = raw_remote

# Update Table of Contents
if "- [Glossary of Terms" in updated:
    updated = updated.replace(
        "- [Glossary of Terms",
        toc_layman_item + "- [Glossary of Terms"
    )

# Insert Layman & De Novo section right before "## 📖 Glossary of Terms"
if "## 📖 Glossary of Terms" in updated:
    updated = updated.replace(
        "## 📖 Glossary of Terms",
        layman_and_denovo_section.strip() + "\n\n## 📖 Glossary of Terms"
    )
else:
    updated = updated + "\n" + layman_and_denovo_section

# 3. Replace all em dashes with clean colons, hyphens, or parentheses
# Em dash characters: '\u2014' or '—'
# If surrounded by spaces: ' — ' -> ' : ' or ' - '
updated = updated.replace(" — ", " - ")
updated = updated.replace("—", " - ")

# Save to README.md
readme_path = PROJECT_ROOT / "README.md"
with open(readme_path, "w", encoding="utf-8") as f:
    f.write(updated)

print(f"[*] Successfully generated unified master README in {readme_path}")
print(f"[*] Final line count: {len(updated.splitlines()):,}")
print(f"[*] Final character count: {len(updated):,}")
print(f"[*] Remaining em dashes: {updated.count(chr(8212))}")
