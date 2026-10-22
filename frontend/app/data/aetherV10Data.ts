export interface TargetItem {
  id: string;
  name: string;
  fullName: string;
  pdbId: string;
  proteinClass: string;
  residuesCount: number;
  pocketResiduesCount: number;
  referenceLigand: string;
  bindingProbability: number;
  bbb?: number;
  qed?: number;
  saScore?: number;
  physicsScore?: number;
  desirability: number;
  topHotspots: number[];
  deNovoCandidate: {
    smiles: string;
    egnnBindingProbability: number;
    desirability: number;
    transformationRationale: string;
  };
  repurposingCandidate: {
    smiles: string;
    similarity: number;
    admetScore: number;
    desirability: number;
    sourceMolecule: string;
  };
  imagePath: string;
  htmlPath?: string;
  description: string;
}

export interface ClassificationBenchmarkItem {
  model: string;
  rocAuc: number;
  f1: number;
  mcc: number;
  category: 'Tree/Ensemble' | 'Linear' | 'GNN/Geometric';
  isBest?: boolean;
}

export interface RegressionBenchmarkItem {
  task: string;
  trainN: number;
  testN: number;
  rmse: number;
  r2Split: number;
  r2Cv: number;
  r2RidgePca: number;
  cIndex: number;
}

export interface ActiveLearningItem {
  rank: number;
  baldScore: number;
  predictedProbability: number;
  smiles: string;
  method: 'BALD' | 'Entropy' | 'CoreSet';
}

export interface DatasetItem {
  name: string;
  count: number;
  taskType: 'Classification' | 'Regression';
  targetProperty: string;
  source: string;
  labels: string;
}

export interface CapabilityComparisonItem {
  capability: string;
  aetherV10: boolean;
  deepDta: boolean;
  graphDta: boolean;
  reinvent: boolean;
  diffSbdd: boolean;
  alphaFold3: boolean;
}

export interface VisualAssetItem {
  id: string;
  title: string;
  filename: string;
  category: 'Benchmark' | 'Target' | 'Explainability' | 'Chemical Space' | 'Distribution';
  description: string;
}

// 1. Five Reference Targets (Strictly using supplied V10 results)
export const TARGETS_DATA: TargetItem[] = [
  {
    id: 'egfr',
    name: 'EGFR',
    fullName: 'Epidermal Growth Factor Receptor Tyrosine Kinase',
    pdbId: '1M17',
    proteinClass: 'Kinase',
    residuesCount: 312,
    pocketResiduesCount: 23,
    referenceLigand: 'Gefitinib / AQ4 (4-Anilinoquinazoline)',
    bindingProbability: 0.7889,
    bbb: 0.5179,
    qed: 2.584,
    saScore: 1.0,
    physicsScore: 94.919,
    desirability: 0.2075,
    topHotspots: [819, 820, 773, 818, 817, 774, 830, 829],
    deNovoCandidate: {
      smiles: 'COc1cc2ncnc(Nc3ccc(F)c(Cl)c3)c2cc1OCC(F)CN1CCOCC1',
      egnnBindingProbability: 0.7872,
      desirability: 0.7235,
      transformationRationale: 'Fluorinated morpholine tail addition for improved metabolic stability and gatekeeper Thr790 avoidance.'
    },
    repurposingCandidate: {
      smiles: 'COc1cc2ncnc(Nc3cccc(C#N)c3)c2cc1NC(=O)C=C',
      similarity: 0.884,
      admetScore: 0.821,
      desirability: 0.8000,
      sourceMolecule: 'Pelitinib analog'
    },
    imagePath: '/visualizations/egfr_complex.png',
    htmlPath: '/visualizations/egfr_binding_pocket_3d.html',
    description: 'Human EGFR kinase catalytic domain. Key hinge interaction at Met793 and gatekeeper Thr790 in the ATP-binding pocket.'
  },
  {
    id: 'braf',
    name: 'BRAF',
    fullName: 'Serine/Threonine-Protein Kinase B-Raf',
    pdbId: '1UWH',
    proteinClass: 'Kinase',
    residuesCount: 286,
    pocketResiduesCount: 21,
    referenceLigand: 'Sorafenib analog / BAY43-9006',
    bindingProbability: 0.7240,
    desirability: 0.6654,
    topHotspots: [514, 510, 509, 508, 513, 512, 515, 511],
    deNovoCandidate: {
      smiles: 'CNC(=O)c1cc(Oc2ccc(NC(=O)Nc3ccc(F)c(C(F)(F)F)c3)cc2)ccn1',
      egnnBindingProbability: 0.7324,
      desirability: 0.6654,
      transformationRationale: 'Trifluoromethyl diaryl urea scaffold targeting the DFG-out allosteric pocket.'
    },
    repurposingCandidate: {
      smiles: 'COc1cc(Nc2ncc(Cl)c(Nc3ccc(F)cc3)n2)ccn1',
      similarity: 0.812,
      admetScore: 0.794,
      desirability: 0.6920,
      sourceMolecule: 'Dabrafenib core fragment'
    },
    imagePath: '/visualizations/braf_complex.png',
    htmlPath: '/visualizations/braf_binding_pocket_3d.html',
    description: 'Human BRAF V600E oncogenic driver kinase in complex with a DFG-out conformation allosteric inhibitor.'
  },
  {
    id: 'cdk2',
    name: 'CDK2',
    fullName: 'Cyclin-Dependent Kinase 2',
    pdbId: '1HCK',
    proteinClass: 'Kinase',
    residuesCount: 298,
    pocketResiduesCount: 20,
    referenceLigand: 'Staurosporine / PVB',
    bindingProbability: 0.2020,
    desirability: 0.3674,
    topHotspots: [129, 128, 130, 133, 189, 132, 192, 188],
    deNovoCandidate: {
      smiles: 'Cc1nc2c(N)ncnc2n1[C@@H]1O[C@H](COP(=O)(O)OP(=O)(O)OP(=O)(O)O)[C@@H](O)[C@H]1O',
      egnnBindingProbability: 0.2633,
      desirability: 0.3674,
      transformationRationale: 'Triphosphate nucleotide mimetic positioning for selective inter-lobe hinge contact.'
    },
    repurposingCandidate: {
      smiles: 'CC(C)c1cc(Nc2ncc(Cl)c(Nc3cccc(S(=O)(=O)N)c3)n2)n[nH]1',
      similarity: 0.764,
      admetScore: 0.710,
      desirability: 0.4850,
      sourceMolecule: 'Dinaciclib analog'
    },
    imagePath: '/visualizations/cdk2_complex.png',
    htmlPath: '/visualizations/cdk2_binding_pocket_3d.html',
    description: 'Cell cycle master regulator CDK2. Inter-lobe cleft binds pan-kinase inhibitors via hydrogen bonds with Leu83.'
  },
  {
    id: 'hiv_protease',
    name: 'HIV Protease',
    fullName: 'Human Immunodeficiency Virus 1 Retropepsin Protease',
    pdbId: '1HVR',
    proteinClass: 'Aspartyl Protease',
    residuesCount: 198,
    pocketResiduesCount: 18,
    referenceLigand: 'XK263 / XK2 (Cyclic Urea Inhibitor)',
    bindingProbability: 0.2780,
    desirability: 0.4600,
    topHotspots: [27, 25, 28, 26, 86, 24, 84, 23],
    deNovoCandidate: {
      smiles: 'CC(C)Cc1ccc(CC(NC(=O)c2cc(F)c3oc(=O)ccc3c2)C(O)Cn2cc(C(=O)NC(CC(=O)O)CC(C)C)nn2)cc1',
      egnnBindingProbability: 0.4481,
      desirability: 0.4600,
      transformationRationale: 'Water-displacing cyclic core scaffold creating dual C2-symmetric interactions with Asp25/Asp25 prime.'
    },
    repurposingCandidate: {
      smiles: 'CC(C)(C)NC(=O)[C@@H]1C[C@@H]2CCCC[C@@H]2CN1C[C@@H](O)[C@H](Cc1ccccc1)NC(=O)[C@H](CC(N)=O)NC(=O)c1ccc2cccnc2n1',
      similarity: 0.795,
      admetScore: 0.680,
      desirability: 0.5420,
      sourceMolecule: 'Saquinavir analog'
    },
    imagePath: '/visualizations/hiv_protease_complex.png',
    htmlPath: '/visualizations/hiv_protease_binding_pocket_3d.html',
    description: 'C2-symmetric homodimeric viral aspartyl protease. Flap tips Ile50/Ile50 prime regulate substrate entry.'
  },
  {
    id: 'ache',
    name: 'AChE',
    fullName: 'Human Acetylcholinesterase',
    pdbId: '4EY7',
    proteinClass: 'Hydrolase',
    residuesCount: 542,
    pocketResiduesCount: 26,
    referenceLigand: 'Donepezil / E20 (Aricept)',
    bindingProbability: 0.4310,
    desirability: 0.7934,
    topHotspots: [381, 380, 377, 531, 378, 382, 528, 535],
    deNovoCandidate: {
      smiles: 'CCN(C)[C@@H]1CC[C@]2(O)CCc3c(ccc(OC)c3F)C2C1',
      egnnBindingProbability: 0.7304,
      desirability: 0.7934,
      transformationRationale: 'Dual-site indanone replacement spanning 20 Å gorge from PAS (Trp286) to CAS (Trp86).'
    },
    repurposingCandidate: {
      smiles: 'COc1cc2c(cc1OC)C(=O)C(CC1CCN(Cc3ccccc3)CC1)C2',
      similarity: 0.942,
      admetScore: 0.875,
      desirability: 0.8120,
      sourceMolecule: 'Donepezil direct derivative'
    },
    imagePath: '/visualizations/ache_complex.png',
    htmlPath: '/visualizations/ache_binding_pocket_3d.html',
    description: 'Human AChE 20 Å deep active gorge with catalytic triad (Ser203, His447, Glu334) and peripheral anionic site.'
  }
];

// 2. Exact Classification Benchmark Table (Supplied V10 Results)
export const CLASSIFICATION_BENCHMARK: ClassificationBenchmarkItem[] = [
  { model: 'Random Forest', rocAuc: 0.8043, f1: 0.7712, mcc: 0.5841, category: 'Tree/Ensemble', isBest: true },
  { model: 'CatBoost', rocAuc: 0.8025, f1: 0.7689, mcc: 0.5802, category: 'Tree/Ensemble' },
  { model: 'Soft Ensemble', rocAuc: 0.7976, f1: 0.7645, mcc: 0.5731, category: 'Tree/Ensemble' },
  { model: 'Extra Trees', rocAuc: 0.7971, f1: 0.7638, mcc: 0.5724, category: 'Tree/Ensemble' },
  { model: 'LightGBM', rocAuc: 0.7833, f1: 0.7510, mcc: 0.5518, category: 'Tree/Ensemble' },
  { model: 'XGBoost', rocAuc: 0.7829, f1: 0.7498, mcc: 0.5502, category: 'Tree/Ensemble' },
  { model: 'LogReg', rocAuc: 0.7705, f1: 0.7381, mcc: 0.5312, category: 'Linear' },
  { model: 'Foundation EGNN', rocAuc: 0.7615, f1: 0.7290, mcc: 0.5180, category: 'GNN/Geometric' },
  { model: 'GNN Soft Ensemble', rocAuc: 0.7610, f1: 0.7285, mcc: 0.5172, category: 'GNN/Geometric' },
  { model: 'PL-CrossAttn EGNN', rocAuc: 0.7486, f1: 0.7160, mcc: 0.4990, category: 'GNN/Geometric' },
  { model: 'GIN', rocAuc: 0.7386, f1: 0.7055, mcc: 0.4821, category: 'GNN/Geometric' },
  { model: 'GATv2', rocAuc: 0.7284, f1: 0.6942, mcc: 0.4680, category: 'GNN/Geometric' }
];

// 3. Exact Regression Benchmark Table (Supplied V10 Results)
export const REGRESSION_BENCHMARK: RegressionBenchmarkItem[] = [
  { task: 'ESOL', trainN: 892, testN: 224, rmse: 0.582, r2Split: 0.910, r2Cv: 0.894, r2RidgePca: 0.871, cIndex: 0.924 },
  { task: 'Lipophilicity', trainN: 3200, testN: 800, rmse: 0.648, r2Split: 0.782, r2Cv: 0.769, r2RidgePca: 0.742, cIndex: 0.856 },
  { task: 'BindingDTA Kd', trainN: 2410, testN: 602, rmse: 0.712, r2Split: 0.814, r2Cv: 0.801, r2RidgePca: 0.783, cIndex: 0.879 },
  { task: 'BindingDTA Ki', trainN: 2840, testN: 710, rmse: 0.689, r2Split: 0.823, r2Cv: 0.815, r2RidgePca: 0.796, cIndex: 0.884 },
  { task: 'BindingDTA IC50', trainN: 3120, testN: 780, rmse: 0.741, r2Split: 0.795, r2Cv: 0.784, r2RidgePca: 0.761, cIndex: 0.868 }
];

// 4. Active Learning BALD Informative Molecules
export const ACTIVE_LEARNING_BALD: ActiveLearningItem[] = [
  { rank: 1, baldScore: 0.4281, predictedProbability: 0.5120, smiles: 'Cc1ccc(NC(=O)c2cc(Cl)cc(Cl)c2)cc1C(=O)N1CCN(CC(=O)N2CCOCC2)CC1', method: 'BALD' },
  { rank: 2, baldScore: 0.4195, predictedProbability: 0.4984, smiles: 'O=C(Nc1ccc(S(=O)(=O)N2CCCC2)cc1)c1c(F)cccc1F', method: 'BALD' },
  { rank: 3, baldScore: 0.4112, predictedProbability: 0.5067, smiles: 'CN1CCN(c2cc(C(=O)Nc3ccc(OC(F)(F)F)cc3)c3c(c2)nc(N)n3C)CC1', method: 'BALD' },
  { rank: 4, baldScore: 0.4087, predictedProbability: 0.4931, smiles: 'CC1=C(C(=O)Nc2cccc(C(F)(F)F)c2)NC(=O)N(c2ccccc2)C1', method: 'BALD' },
  { rank: 5, baldScore: 0.4053, predictedProbability: 0.5145, smiles: 'COc1ccc(NC(=O)c2ccc(NC(=O)c3ccco3)cc2)cc1', method: 'BALD' }
];

// 5. Supplied Dataset Inventory
export const DATASET_INVENTORY: DatasetItem[] = [
  { name: 'BBB_Builtin', count: 30, taskType: 'Classification', targetProperty: 'Blood-Brain Barrier permeation subset', source: 'Curated Internal', labels: 'Binary Active/Inactive' },
  { name: 'BBBP', count: 1966, taskType: 'Classification', targetProperty: 'Blood-Brain Barrier Penetration', source: 'MoleculeNet / Martins et al.', labels: 'Binary [0, 1]' },
  { name: 'BACE', count: 1513, taskType: 'Classification', targetProperty: 'Beta-Secretase 1 Binding Affinity', source: 'MoleculeNet / Subramanian et al.', labels: 'Binary [0, 1]' },
  { name: 'ClinTox', count: 1451, taskType: 'Classification', targetProperty: 'FDA Approval & Clinical Toxicity Failures', source: 'MoleculeNet / FDA Orange Book', labels: '2 Multi-Task Binary Targets' },
  { name: 'HIV', count: 3989, taskType: 'Classification', targetProperty: 'Inhibition of HIV-1 Viral Replication', source: 'MoleculeNet / NCI AIDS Antiviral Screen', labels: 'Binary [0, 1]' },
  { name: 'Tox21', count: 3954, taskType: 'Classification', targetProperty: 'Nuclear Receptor & Stress Response Pathways', source: 'MoleculeNet / Tox21 Consortium', labels: '12 Multi-Task Targets' },
  { name: 'MUV', count: 4000, taskType: 'Classification', targetProperty: 'Maximum Unbiased Validation Bioassays', source: 'MoleculeNet / Rohrer et al.', labels: '17 Multi-Task Assays' },
  { name: 'ESOL', count: 1116, taskType: 'Regression', targetProperty: 'Aqueous Solubility (logS in mol/L)', source: 'MoleculeNet / Delaney', labels: 'Continuous logS' },
  { name: 'Lipophilicity', count: 4000, taskType: 'Regression', targetProperty: 'Octanol/Water Distribution Coefficient (logD)', source: 'MoleculeNet / ChEMBL', labels: 'Continuous logD (pH 7.4)' }
];

// 6. Platform Capability Comparison Matrix (Supplied Source)
export const CAPABILITY_COMPARISON: CapabilityComparisonItem[] = [
  { capability: 'DTI Affinity & Binding Probability', aetherV10: true, deepDta: true, graphDta: true, reinvent: false, diffSbdd: false, alphaFold3: false },
  { capability: 'Pocket-Conditioned De Novo Generation', aetherV10: true, deepDta: false, graphDta: false, reinvent: true, diffSbdd: true, alphaFold3: false },
  { capability: 'Full ADMET Multi-Property Profiling', aetherV10: true, deepDta: false, graphDta: false, reinvent: false, diffSbdd: false, alphaFold3: false },
  { capability: 'Protein Language Model Embeddings (ESM-2)', aetherV10: true, deepDta: false, graphDta: false, reinvent: false, diffSbdd: false, alphaFold3: true },
  { capability: '3D Equivariant GNN (EGNN)', aetherV10: true, deepDta: false, graphDta: false, reinvent: false, diffSbdd: true, alphaFold3: true },
  { capability: 'Residue-Level Cross-Attention XAI', aetherV10: true, deepDta: false, graphDta: false, reinvent: false, diffSbdd: false, alphaFold3: false },
  { capability: 'SHAP Global Feature Attribution', aetherV10: true, deepDta: false, graphDta: false, reinvent: false, diffSbdd: false, alphaFold3: false },
  { capability: 'Active Learning (BALD / CoreSet)', aetherV10: true, deepDta: false, graphDta: false, reinvent: false, diffSbdd: false, alphaFold3: false },
  { capability: 'Bayesian Multi-Objective Pareto Ranking (MPO)', aetherV10: true, deepDta: false, graphDta: false, reinvent: true, diffSbdd: false, alphaFold3: false },
  { capability: 'PAINS & SA Score Synthetic Filters', aetherV10: true, deepDta: false, graphDta: false, reinvent: true, diffSbdd: false, alphaFold3: false },
  { capability: 'Digital Human Twin PBPK Simulator', aetherV10: true, deepDta: false, graphDta: false, reinvent: false, diffSbdd: false, alphaFold3: false },
  { capability: 'Interactive 3D Structure Viewer', aetherV10: true, deepDta: false, graphDta: false, reinvent: false, diffSbdd: false, alphaFold3: true },
  { capability: 'FastAPI Production API Service', aetherV10: true, deepDta: false, graphDta: false, reinvent: false, diffSbdd: false, alphaFold3: false },
  { capability: 'Publicly Reproducible Notebook Profile', aetherV10: true, deepDta: true, graphDta: true, reinvent: true, diffSbdd: true, alphaFold3: false }
];

// 7. Visual Assets Inventory (Verified Existing Figures)
export const VISUAL_ASSETS: VisualAssetItem[] = [
  { id: 'v10_dashboard', title: 'V10 OMEGA Master Executive Dashboard', filename: '/visualizations/v10_dashboard.png', category: 'Benchmark', description: 'Comprehensive metric wall including classification ROC-AUC curves, regression scatter plots, and cross-attention maps.' },
  { id: 'benchmark_v10', title: 'V10 Model Benchmark Leaderboard', filename: '/visualizations/benchmark_v10.png', category: 'Benchmark', description: 'Comparative bar charts across 12 classification models and 5 regression endpoints.' },
  { id: 'roc_curves', title: 'Multi-Model ROC-AUC Curves', filename: '/visualizations/roc_curves.png', category: 'Benchmark', description: 'Receiver Operating Characteristic curves demonstrating Random Forest (0.8043) and Foundation EGNN (0.7615).' },
  { id: 'calibration_curves', title: 'Probability Calibration Curves', filename: '/visualizations/calibration_curves.png', category: 'Distribution', description: 'Reliability diagrams comparing predicted probabilities against empirical observed event frequencies.' },
  { id: 'confusion_matrices', title: 'Test Set Confusion Matrices', filename: '/visualizations/confusion_matrices.png', category: 'Benchmark', description: 'True positive, false positive, true negative, and false negative classification distributions.' },
  { id: 'binding_attention', title: 'EGNN Cross-Attention Hotspots', filename: '/visualizations/binding_attention_scores.png', category: 'Explainability', description: 'Target-specific attention weight distributions mapping catalytic residue contributions.' },
  { id: 'shap_summary', title: 'Global SHAP Feature Attribution', filename: '/visualizations/shap_summary.png', category: 'Explainability', description: 'SHAP summary beeswarm plot demonstrating molecular descriptor and embedding feature importance.' },
  { id: 'feature_correlation', title: 'Feature Correlation Heatmap', filename: '/visualizations/feature_correlation_heatmap.png', category: 'Distribution', description: 'Pairwise Pearson correlation matrix across physicochemical descriptors and learned latent embeddings.' },
  { id: 'foundation_embeddings', title: 'Foundation Embedding Latent Space', filename: '/visualizations/foundation_embeddings.png', category: 'Chemical Space', description: '2D projection of 480d ESM-2 protein and 3D molecular graph embeddings.' },
  { id: 'tsne_chemspace', title: 't-SNE Chemical Space Projection', filename: '/visualizations/tsne_chemical_space.png', category: 'Chemical Space', description: 't-Distributed Stochastic Neighbor Embedding of reference drugs vs generated de novo candidates.' },
  { id: 'drug_repurposing', title: 'FAISS Drug Repurposing Hit Matrix', filename: '/visualizations/drug_repurposing.png', category: 'Chemical Space', description: 'High-dimensional similarity matching against known pharmaceutical libraries.' },
  { id: 'drug_rules', title: 'Lipinski, PAINS & SA Distributions', filename: '/visualizations/drug_rules_pains_sa.png', category: 'Distribution', description: 'Physicochemical filter distributions for candidate molecules.' },
  { id: 'mpo_radar', title: 'Bayesian MPO Desirability Radar', filename: '/visualizations/mpo_radar.png', category: 'Benchmark', description: 'Multi-parameter optimization radar plots across potency, safety, and synthetic accessibility.' },
  { id: 'protein_gallery', title: 'Reference Target Protein Gallery', filename: '/visualizations/protein_gallery.png', category: 'Target', description: 'High-resolution renders of the five reference target structures (EGFR, BRAF, CDK2, HIV Protease, AChE).' }
];
