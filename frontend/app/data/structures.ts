import { ProteinStructure } from '../types/structure';

export const STRUCTURES_DATA: ProteinStructure[] = [
  {
    id: '6LU7',
    title: 'SARS-CoV-2 Main Protease (Mpro) in Complex with Inhibitor N3',
    organism: 'SARS-CoV-2 (Severe acute respiratory syndrome coronavirus 2)',
    chain: 'A',
    resolution: '2.16 Å',
    method: 'X-Ray Diffraction',
    classification: 'Viral Hydrolase / Cysteine Protease',
    ligand: 'N3 (Covalent Michael Acceptor Inhibitor)',
    uniprotId: 'P0DTD1',
    lengthAa: 306,
    mwKda: 33.8,
    description:
      'The crystal structure of SARS-CoV-2 main protease (Mpro / 3CLpro) complexed with the wide-spectrum mechanism-based peptide inhibitor N3. The catalytic active site features a classic non-canonical catalytic dyad formed by His41 and Cys145, wherein Cys145 forms a covalent carbon-sulfur bond with the beta-carbon of the inhibitor.',
    visualization: {
      accentColor: '#e8702a',
      revealLabel: 'CATALYTIC DYAD & COVALENT BINDING POCKET',
      baseImage: '',
      revealImage: ''
    },
    residues: [
      {
        id: '6LU7-41',
        number: 41,
        name: 'HIS 41',
        chain: 'A',
        role: 'Catalytic dyad base (General acid-base proton transfer)',
        secondaryStructure: 'alpha-helix',
        coordinates: { x: 48.5, y: 49.0 }
      },
      {
        id: '6LU7-145',
        number: 145,
        name: 'CYS 145',
        chain: 'A',
        role: 'Catalytic dyad nucleophile (Forms covalent thiol linkage with ligand)',
        secondaryStructure: 'loop',
        coordinates: { x: 53.2, y: 48.0 }
      },
      {
        id: '6LU7-143',
        number: 143,
        name: 'GLY 143',
        chain: 'A',
        role: 'Oxyanion hole backbone amide donor (Stabilizes tetrahedral transition state)',
        secondaryStructure: 'loop',
        coordinates: { x: 52.0, y: 45.2 }
      },
      {
        id: '6LU7-163',
        number: 163,
        name: 'HIS 163',
        chain: 'A',
        role: 'S1 subsite H-bond donor (Confers absolute glutamine P1 substrate specificity)',
        secondaryStructure: 'beta-sheet',
        coordinates: { x: 55.4, y: 52.1 }
      },
      {
        id: '6LU7-166',
        number: 166,
        name: 'GLU 166',
        chain: 'A',
        role: 'N-finger dimerization bridge & S1 pocket boundary anchor',
        secondaryStructure: 'beta-sheet',
        coordinates: { x: 57.0, y: 47.8 }
      },
      {
        id: '6LU7-187',
        number: 187,
        name: 'ASP 187',
        chain: 'A',
        role: 'Catalytic loop salt-bridge anchor (Stabilizes His41 orientation via Arg40)',
        secondaryStructure: 'loop',
        coordinates: { x: 46.2, y: 53.5 }
      },
      {
        id: '6LU7-189',
        number: 189,
        name: 'GLN 189',
        chain: 'A',
        role: 'S2 subsite hydrophobic flap (Accommodates bulky leucine/phenylalanine sidechains)',
        secondaryStructure: 'loop',
        coordinates: { x: 50.8, y: 55.0 }
      }
    ],
    bindingSites: [
      {
        id: '6LU7-BS1',
        name: 'Catalytic Substrate Cleavage Cleft (S1-S4 Subpockets)',
        residues: [41, 143, 145, 163, 166, 187, 189],
        ligand: 'N3',
        role: 'Substrate polypeptide processing and covalent inhibition site',
        druggability: 'High (0.88 / 1.0)',
        volume: '842 Å³',
        centerCoordinates: { x: 51.5, y: 49.5 }
      }
    ],
    domains: [
      {
        id: '6LU7-D1',
        name: 'Domain I (Chymotrypsin-like Fold)',
        startResidue: 8,
        endResidue: 101,
        function: 'Forms one half of the active-site catalytic cleft with His41'
      },
      {
        id: '6LU7-D2',
        name: 'Domain II (Six-stranded Beta-Barrel)',
        startResidue: 102,
        endResidue: 184,
        function: 'Carries Cys145 nucleophile and substrate recognition oxyanion loop'
      },
      {
        id: '6LU7-D3',
        name: 'Domain III (Alpha-Helical Dimerization Domain)',
        startResidue: 201,
        endResidue: 306,
        function: 'Five alpha-helices regulating mandatory homodimer enzymatic activation'
      }
    ],
    ligandDetails: {
      id: 'N3',
      name: 'N3 (C54H74N8O10)',
      formula: 'C42H55N5O8',
      mw: '757.9 g/mol',
      bindingSite: 'Catalytic Cleft (S1-S4)',
      interactingResidues: [41, 143, 145, 163, 166, 189],
      affinity: 'IC50 = 0.48 μM',
      mechanism: 'Irreversible covalent addition of Cys145-Sγ to vinyl α,β-unsaturated ester'
    }
  },
  {
    id: '1M17',
    title: 'Human EGFR Kinase Domain in Complex with 4-Anilinoquinazoline (Erlotinib analog)',
    organism: 'Homo sapiens (Human)',
    chain: 'A',
    resolution: '2.60 Å',
    method: 'X-Ray Diffraction',
    classification: 'Transferase / Protein Kinase',
    ligand: 'AQ4 (Erlotinib analog / 4-Anilinoquinazoline)',
    uniprotId: 'P00533',
    lengthAa: 322,
    mwKda: 36.4,
    description:
      'The crystal structure of human Epidermal Growth Factor Receptor (EGFR) tyrosine kinase catalytic domain. The structure reveals the active kinase conformation with the ATP-binding cleft located between the N-terminal and C-terminal lobes, highlighting the critical hinge residue Met793 and the gatekeeper Thr790.',
    visualization: {
      accentColor: '#38bdf8',
      revealLabel: 'ATP HINGE POCKET & GATEKEEPER REGION',
      baseImage: '',
      revealImage: ''
    },
    residues: [
      {
        id: '1M17-793',
        number: 793,
        name: 'MET 793',
        chain: 'A',
        role: 'Kinase hinge backbone donor/acceptor (Forms direct bidentate H-bonds)',
        secondaryStructure: 'loop',
        coordinates: { x: 50.0, y: 50.0 }
      },
      {
        id: '1M17-790',
        number: 790,
        name: 'THR 790',
        chain: 'A',
        role: 'Gatekeeper residue (Site of common drug-resistant T790M steric mutation)',
        secondaryStructure: 'loop',
        coordinates: { x: 47.0, y: 48.0 }
      },
      {
        id: '1M17-745',
        number: 745,
        name: 'LYS 745',
        chain: 'A',
        role: 'Catalytic salt-bridge lysine (Pairs with Glu762 to position ATP alpha/beta phosphates)',
        secondaryStructure: 'beta-sheet',
        coordinates: { x: 53.0, y: 45.0 }
      },
      {
        id: '1M17-855',
        number: 855,
        name: 'ASP 855',
        chain: 'A',
        role: 'DFG motif catalytic aspartate (Coordinates magnesium ion during phosphate transfer)',
        secondaryStructure: 'loop',
        coordinates: { x: 45.0, y: 54.0 }
      },
      {
        id: '1M17-797',
        number: 797,
        name: 'CYS 797',
        chain: 'A',
        role: 'Solvent-front covalent handle (Target of 3rd-generation inhibitors like Osimertinib)',
        secondaryStructure: 'loop',
        coordinates: { x: 56.0, y: 52.0 }
      },
      {
        id: '1M17-718',
        number: 718,
        name: 'LEU 718',
        chain: 'A',
        role: 'P-loop hydrophobic ceiling residue (Stabilizes adenine ring)',
        secondaryStructure: 'loop',
        coordinates: { x: 48.0, y: 43.0 }
      }
    ],
    bindingSites: [
      {
        id: '1M17-BS1',
        name: 'ATP-Binding Catalytic Hinge Pocket',
        residues: [718, 745, 790, 793, 797, 855],
        ligand: 'AQ4',
        role: 'ATP binding, kinase phosphorylation, and targeted inhibitor binding site',
        druggability: 'High (0.92 / 1.0)',
        volume: '960 Å³',
        centerCoordinates: { x: 49.8, y: 49.2 }
      }
    ],
    domains: [
      {
        id: '1M17-D1',
        name: 'N-Terminal Lobe (Five-stranded Beta-Sheet + C-Helix)',
        startResidue: 695,
        endResidue: 775,
        function: 'ATP coordination and regulatory C-helix in/out conformational switching'
      },
      {
        id: '1M17-D2',
        name: 'C-Terminal Lobe (Alpha-Helical Catalytic Core)',
        startResidue: 776,
        endResidue: 968,
        function: 'Substrate peptide binding, catalytic base activation, and DFG activation loop'
      }
    ],
    ligandDetails: {
      id: 'AQ4',
      name: 'AQ4 / Erlotinib (Tarceva analog)',
      formula: 'C22H23N3O4',
      mw: '393.4 g/mol',
      bindingSite: 'ATP Hinge Pocket',
      interactingResidues: [718, 745, 790, 793, 855],
      affinity: 'Kd = 2.4 nM',
      mechanism: 'ATP-competitive reversible kinase inhibition'
    }
  },
  {
    id: '3FU2',
    title: 'Human KRAS G12C in Complex with Switch-II Allosteric Pocket Covalent Inhibitor',
    organism: 'Homo sapiens (Human)',
    chain: 'A',
    resolution: '1.65 Å',
    method: 'X-Ray Diffraction',
    classification: 'Signaling Protein / Small GTPase',
    ligand: 'ARS-1620 analog (Covalent Acrylamide Inhibitor)',
    uniprotId: 'P01116',
    lengthAa: 169,
    mwKda: 19.3,
    description:
      'High-resolution crystal structure of oncogenic KRAS G12C locked in the inactive GDP-bound state by an allosteric covalent inhibitor targeting the cryptic Switch-II pocket (S-IIP). The small molecule exploits mutant Cys12 to permanently disable oncogenic GTP loading and downstream MAPK signaling.',
    visualization: {
      accentColor: '#10b981',
      revealLabel: 'SWITCH-II ALLOSTIC POCKET & MUTANT CYS-12',
      baseImage: '',
      revealImage: ''
    },
    residues: [
      {
        id: '3FU2-12',
        number: 12,
        name: 'CYS 12',
        chain: 'A',
        role: 'Oncogenic mutant driver (Thiol reactive group for covalent electrophiles)',
        secondaryStructure: 'loop',
        coordinates: { x: 50.5, y: 47.0 }
      },
      {
        id: '3FU2-13',
        number: 13,
        name: 'GLY 13',
        chain: 'A',
        role: 'P-loop phosphate binding backbone (Coordinates alpha/beta GTP phosphates)',
        secondaryStructure: 'loop',
        coordinates: { x: 52.0, y: 44.0 }
      },
      {
        id: '3FU2-35',
        number: 35,
        name: 'THR 35',
        chain: 'A',
        role: 'Switch-I effector loop coordinator (Mg2+ cofactor coordination)',
        secondaryStructure: 'loop',
        coordinates: { x: 44.0, y: 50.0 }
      },
      {
        id: '3FU2-60',
        number: 60,
        name: 'GLY 60',
        chain: 'A',
        role: 'Switch-II flexible loop hinge (Undergoes conformational flip upon GDP/GTP exchange)',
        secondaryStructure: 'loop',
        coordinates: { x: 54.0, y: 51.0 }
      },
      {
        id: '3FU2-61',
        number: 61,
        name: 'GLN 61',
        chain: 'A',
        role: 'Catalytic GTP hydrolysis residue (Positions water molecule for nucleophilic attack)',
        secondaryStructure: 'loop',
        coordinates: { x: 56.5, y: 49.0 }
      },
      {
        id: '3FU2-96',
        number: 96,
        name: 'TYR 96',
        chain: 'A',
        role: 'Alpha-3 helix aromatic floor (Rotates to open cryptic Switch-II pocket)',
        secondaryStructure: 'alpha-helix',
        coordinates: { x: 47.5, y: 55.0 }
      }
    ],
    bindingSites: [
      {
        id: '3FU2-BS1',
        name: 'Switch-II Cryptic Allosteric Pocket (S-IIP)',
        residues: [12, 60, 61, 96],
        ligand: 'ARS-1620 analog',
        role: 'Allosteric pocket locking KRAS in the inactive GDP state',
        druggability: 'Moderate-High (0.84 / 1.0)',
        volume: '620 Å³',
        centerCoordinates: { x: 52.0, y: 49.0 }
      }
    ],
    domains: [
      {
        id: '3FU2-D1',
        name: 'G-Domain Catalytic Core (Six Beta-Strands + Five Alpha-Helices)',
        startResidue: 1,
        endResidue: 166,
        function: 'Nucleotide binding, intrinsic GTPase activity, and effector RAF/PI3K recruitment'
      }
    ],
    ligandDetails: {
      id: 'ARS-1620',
      name: 'ARS-1620 analog (Covalent KRAS G12C inhibitor)',
      formula: 'C21H18ClF2N3O2',
      mw: '417.8 g/mol',
      bindingSite: 'Switch-II Allosteric Pocket (S-IIP)',
      interactingResidues: [12, 60, 61, 96],
      affinity: 'IC50 = 320 nM',
      mechanism: 'Selective irreversible covalent alkylation of mutant Cys12'
    }
  },
  {
    id: '4EY7',
    title: 'Human Acetylcholinesterase in Complex with Alzheimer Drug Donepezil (Aricept)',
    organism: 'Homo sapiens (Human)',
    chain: 'A',
    resolution: '2.35 Å',
    method: 'X-Ray Diffraction',
    classification: 'Hydrolase / Neurotransmission',
    ligand: 'E20 (Donepezil / Aricept)',
    uniprotId: 'P22303',
    lengthAa: 542,
    mwKda: 60.1,
    description:
      'Structure of human acetylcholinesterase (hAChE) bound to Donepezil, a blockbuster drug for Alzheimer disease. Donepezil spans the entire 20-Angstrom length of the active-site gorge, simultaneously interacting with the peripheral anionic site (PAS) at the surface and the catalytic triad at the base.',
    visualization: {
      accentColor: '#a855f7',
      revealLabel: '20-ÅNGSTRÖM CATALYTIC GORGE & PERIPHERAL ANIONIC SITE',
      baseImage: '',
      revealImage: ''
    },
    residues: [
      {
        id: '4EY7-203',
        number: 203,
        name: 'SER 203',
        chain: 'A',
        role: 'Catalytic triad nucleophile (Forms acyl-enzyme covalent intermediate with acetylcholine)',
        secondaryStructure: 'loop',
        coordinates: { x: 50.0, y: 55.0 }
      },
      {
        id: '4EY7-447',
        number: 447,
        name: 'HIS 447',
        chain: 'A',
        role: 'Catalytic triad base (Activates Ser203 hydroxyl via proton abstraction)',
        secondaryStructure: 'loop',
        coordinates: { x: 48.0, y: 53.0 }
      },
      {
        id: '4EY7-334',
        number: 334,
        name: 'GLU 334',
        chain: 'A',
        role: 'Catalytic triad acid (Orients His447 imidazole ring)',
        secondaryStructure: 'loop',
        coordinates: { x: 46.0, y: 56.0 }
      },
      {
        id: '4EY7-86',
        number: 86,
        name: 'TRP 86',
        chain: 'A',
        role: 'Choline binding site (Cation-pi aromatic cage binding quaternary ammonium)',
        secondaryStructure: 'alpha-helix',
        coordinates: { x: 52.0, y: 51.0 }
      },
      {
        id: '4EY7-286',
        number: 286,
        name: 'TRP 286',
        chain: 'A',
        role: 'Peripheral Anionic Site (PAS) entry gate at gorge rim',
        secondaryStructure: 'loop',
        coordinates: { x: 54.0, y: 43.0 }
      },
      {
        id: '4EY7-337',
        number: 337,
        name: 'TYR 337',
        chain: 'A',
        role: 'Gorge bottleneck aromatic constriction residue',
        secondaryStructure: 'loop',
        coordinates: { x: 51.0, y: 48.0 }
      }
    ],
    bindingSites: [
      {
        id: '4EY7-BS1',
        name: '20-Ångström Deep Catalytic Gorge & Peripheral Anionic Site (PAS)',
        residues: [86, 203, 286, 334, 337, 447],
        ligand: 'E20',
        role: 'Rapid neurotransmitter acetylcholine hydrolysis and dual-site inhibition',
        druggability: 'High (0.95 / 1.0)',
        volume: '1120 Å³',
        centerCoordinates: { x: 50.8, y: 49.5 }
      }
    ],
    domains: [
      {
        id: '4EY7-D1',
        name: 'Alpha/Beta Hydrolase Fold Domain',
        startResidue: 4,
        endResidue: 535,
        function: 'Central 12-stranded mixed beta-sheet surrounded by 14 alpha-helices forming deep gorge'
      }
    ],
    ligandDetails: {
      id: 'E20',
      name: 'Donepezil / Aricept (E20)',
      formula: 'C24H29NO3',
      mw: '379.5 g/mol',
      bindingSite: 'Catalytic Gorge (spans PAS to CAS)',
      interactingResidues: [86, 286, 337, 203],
      affinity: 'Ki = 5.7 nM',
      mechanism: 'Dual-site reversible competitive inhibitor spanning full gorge length'
    }
  },
  {
    id: '1HCK',
    title: 'Human Cyclin-Dependent Kinase 2 (CDK2) in Complex with Staurosporine',
    organism: 'Homo sapiens (Human)',
    chain: 'A',
    resolution: '1.90 Å',
    method: 'X-Ray Diffraction',
    classification: 'Cell Cycle Control / Serine-Threonine Kinase',
    ligand: 'PVB (Staurosporine / Bis-indole alkaloid)',
    uniprotId: 'P24941',
    lengthAa: 298,
    mwKda: 33.9,
    description:
      'High-resolution crystal structure of human CDK2, a master cell-cycle regulator governing G1/S transition. Bound to Staurosporine, the prototypical pan-kinase inhibitor, illustrating ATP competitive binding in the inter-lobe cleft and coordination with hinge donor Leu83 and gatekeeper Phe80.',
    visualization: {
      accentColor: '#f59e0b',
      revealLabel: 'INTER-LOBE HINGE CLEFT & DFG ACTIVATION LOOP',
      baseImage: '',
      revealImage: ''
    },
    residues: [
      {
        id: '1HCK-83',
        number: 83,
        name: 'LEU 83',
        chain: 'A',
        role: 'Hinge backbone hydrogen bond donor/acceptor',
        secondaryStructure: 'loop',
        coordinates: { x: 51.0, y: 49.0 }
      },
      {
        id: '1HCK-81',
        number: 81,
        name: 'GLU 81',
        chain: 'A',
        role: 'Hinge donor carbonyl interaction',
        secondaryStructure: 'loop',
        coordinates: { x: 49.0, y: 48.0 }
      },
      {
        id: '1HCK-80',
        number: 80,
        name: 'PHE 80',
        chain: 'A',
        role: 'Gatekeeper aromatic residue (Restricts pocket entrance volume)',
        secondaryStructure: 'loop',
        coordinates: { x: 47.0, y: 50.0 }
      },
      {
        id: '1HCK-33',
        number: 33,
        name: 'LYS 33',
        chain: 'A',
        role: 'Catalytic invariant lysine (Interacts with Glu51 on C-helix)',
        secondaryStructure: 'beta-sheet',
        coordinates: { x: 53.0, y: 45.0 }
      },
      {
        id: '1HCK-145',
        number: 145,
        name: 'ASP 145',
        chain: 'A',
        role: 'DFG motif magnesium coordinating residue',
        secondaryStructure: 'loop',
        coordinates: { x: 46.0, y: 54.0 }
      }
    ],
    bindingSites: [
      {
        id: '1HCK-BS1',
        name: 'ATP Catalytic Inter-Lobe Cleft',
        residues: [33, 80, 81, 83, 145],
        ligand: 'PVB',
        role: 'Cell cycle phosphorylation and targeted oncology kinase inhibition',
        druggability: 'High (0.91 / 1.0)',
        volume: '880 Å³',
        centerCoordinates: { x: 49.5, y: 49.0 }
      }
    ],
    domains: [
      {
        id: '1HCK-D1',
        name: 'N-Terminal Lobe (Beta-Sheet Dominant)',
        startResidue: 1,
        endResidue: 85,
        function: 'ATP coordination and cyclin binding PSTAIRE alpha-helix'
      },
      {
        id: '1HCK-D2',
        name: 'C-Terminal Lobe (Alpha-Helical Core)',
        startResidue: 86,
        endResidue: 298,
        function: 'Substrate peptide recognition and Thr160 phosphorylation activation T-loop'
      }
    ],
    ligandDetails: {
      id: 'PVB',
      name: 'Staurosporine (PVB)',
      formula: 'C28H26N4O3',
      mw: '466.5 g/mol',
      bindingSite: 'Inter-Lobe ATP Hinge Cleft',
      interactingResidues: [33, 80, 81, 83, 145],
      affinity: 'Kd = 7.0 nM',
      mechanism: 'Potent ATP-competitive non-selective kinase inhibitor'
    }
  },
  {
    id: '1HVR',
    title: 'HIV-1 Protease Homodimer in Complex with Cyclic Urea Inhibitor XK263',
    organism: 'Human immunodeficiency virus 1 (HIV-1)',
    chain: 'A/B',
    resolution: '1.80 Å',
    method: 'X-Ray Diffraction',
    classification: 'Viral Hydrolase / Aspartyl Protease',
    ligand: 'XK2 (XK263 / Cyclic Urea Inhibitor)',
    uniprotId: 'P03366',
    lengthAa: 198,
    mwKda: 21.6,
    description:
      'High-resolution crystal structure of the C2-symmetric HIV-1 retropepsin protease homodimer. The structure demonstrates the displacement of the conserved structural flap water molecule by the cyclic urea carbonyl oxygen of inhibitor XK263, creating direct hydrogen bonds with flap residues Ile50 and Ile50 prime.',
    visualization: {
      accentColor: '#ec4899',
      revealLabel: 'C2-SYMMETRIC CATALYTIC CAVITY & WATER-DISPLACING FLAPS',
      baseImage: '',
      revealImage: ''
    },
    residues: [
      {
        id: '1HVR-25A',
        number: 25,
        name: 'ASP 25',
        chain: 'A',
        role: 'Catalytic aspartate (Unprotonated general base nucleophile in homodimer)',
        secondaryStructure: 'loop',
        coordinates: { x: 48.0, y: 52.0 }
      },
      {
        id: '1HVR-25B',
        number: 25,
        name: 'ASP 25\'',
        chain: 'B',
        role: 'Catalytic aspartate (Protonated general acid donor in homodimer)',
        secondaryStructure: 'loop',
        coordinates: { x: 52.0, y: 52.0 }
      },
      {
        id: '1HVR-50A',
        number: 50,
        name: 'ILE 50',
        chain: 'A',
        role: 'Flexible flap tip backbone (Forms direct H-bonds with cyclic urea inhibitor)',
        secondaryStructure: 'loop',
        coordinates: { x: 47.0, y: 44.0 }
      },
      {
        id: '1HVR-50B',
        number: 50,
        name: 'ILE 50\'',
        chain: 'B',
        role: 'Flexible flap tip backbone (Forms symmetric H-bonds with inhibitor)',
        secondaryStructure: 'loop',
        coordinates: { x: 53.0, y: 44.0 }
      },
      {
        id: '1HVR-84A',
        number: 84,
        name: 'ILE 84',
        chain: 'A',
        role: 'S1/S1\' subsite hydrophobic wall residue',
        secondaryStructure: 'beta-sheet',
        coordinates: { x: 44.0, y: 50.0 }
      }
    ],
    bindingSites: [
      {
        id: '1HVR-BS1',
        name: 'C2-Symmetric Catalytic Dimer Cavity (S1-S3 Subsites)',
        residues: [25, 50, 84],
        ligand: 'XK2',
        role: 'Viral polyprotein Gag-Pol maturation cleavage site',
        druggability: 'High (0.94 / 1.0)',
        volume: '930 Å³',
        centerCoordinates: { x: 50.0, y: 48.5 }
      }
    ],
    domains: [
      {
        id: '1HVR-D1',
        name: 'Subunit Monomer A',
        startResidue: 1,
        endResidue: 99,
        function: 'Forms one symmetric half of the aspartyl protease cavity with flexible flap'
      },
      {
        id: '1HVR-D2',
        name: 'Subunit Monomer B',
        startResidue: 1,
        endResidue: 99,
        function: 'Symmetric homodimer partner completing the catalytic machinery'
      }
    ],
    ligandDetails: {
      id: 'XK2',
      name: 'XK263 (Cyclic Urea Protease Inhibitor)',
      formula: 'C28H28N2O4S',
      mw: '488.6 g/mol',
      bindingSite: 'Dimer Catalytic Cavity',
      interactingResidues: [25, 50, 84],
      affinity: 'Ki = 0.27 nM',
      mechanism: 'Structure-based non-peptide inhibitor directly displacing flap water molecule'
    }
  }
];

export function getStructureById(id: string): ProteinStructure {
  const normalized = id.trim().toUpperCase();
  const match = STRUCTURES_DATA.find((s) => s.id.toUpperCase() === normalized);
  return match || STRUCTURES_DATA[0];
}

export function searchStructures(query: string): ProteinStructure[] {
  if (!query || !query.trim()) return STRUCTURES_DATA;
  const q = query.toLowerCase().trim();
  return STRUCTURES_DATA.filter((s) => {
    return (
      s.id.toLowerCase().includes(q) ||
      s.title.toLowerCase().includes(q) ||
      s.organism.toLowerCase().includes(q) ||
      s.classification.toLowerCase().includes(q) ||
      (s.ligand && s.ligand.toLowerCase().includes(q)) ||
      s.residues.some((r) => r.name.toLowerCase().includes(q) || r.role.toLowerCase().includes(q))
    );
  });
}
