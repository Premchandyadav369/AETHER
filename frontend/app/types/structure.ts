export type VisualizationMode =
  | 'structure'
  | 'surface'
  | 'binding-site'
  | 'residues'
  | 'ligand';

export interface Residue {
  id: string;
  number: number;
  name: string;
  chain: string;
  role: string;
  secondaryStructure?: 'alpha-helix' | 'beta-sheet' | 'loop';
  coordinates?: { x: number; y: number };
}

export interface BindingSite {
  id: string;
  name: string;
  residues: number[];
  ligand?: string;
  role: string;
  druggability?: string;
  volume?: string;
  centerCoordinates?: { x: number; y: number };
}

export interface ProteinDomain {
  id: string;
  name: string;
  startResidue: number;
  endResidue: number;
  function: string;
}

export interface LigandInfo {
  id: string;
  name: string;
  formula?: string;
  mw?: string;
  bindingSite: string;
  interactingResidues: number[];
  affinity?: string;
  mechanism?: string;
}

export interface ProteinStructure {
  id: string;
  title: string;
  organism: string;
  chain: string;
  resolution: string;
  method: string;
  classification: string;
  ligand?: string;
  description: string;
  uniprotId?: string;
  lengthAa: number;
  mwKda: number;

  visualization: {
    baseImage?: string;
    revealImage?: string;
    accentColor: string;
    revealLabel: string;
  };

  residues: Residue[];
  bindingSites: BindingSite[];
  domains: ProteinDomain[];
  ligandDetails?: LigandInfo;
}

export interface AppState {
  selectedStructureId: string;
  visualizationMode: VisualizationMode;
  selectedResidueId: string | null;
  selectedBindingSiteId: string | null;
  selectedDomainId: string | null;
  searchQuery: string;
  mobileMenuOpen: boolean;
}
