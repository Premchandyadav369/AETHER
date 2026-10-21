'use client';

import React, { useState } from 'react';
import { ProteinStructure, VisualizationMode, Residue, BindingSite } from '../../types/structure';
import ResiduePanel from './ResiduePanel';
import LigandPanel from './LigandPanel';
import AnalysisPanel from './AnalysisPanel';
import { Layers, Atom, Scan, Dna, FlaskConical, CircleDot, Info, Check, Sparkles } from 'lucide-react';

interface ProteinViewerProps {
  structure: ProteinStructure;
  visualizationMode: VisualizationMode;
  onModeChange: (mode: VisualizationMode) => void;
  selectedResidueId: string | null;
  onSelectResidue: (id: string | null) => void;
  selectedBindingSiteId: string | null;
  onSelectBindingSite: (id: string | null) => void;
  selectedDomainId: string | null;
  onSelectDomain: (id: string | null) => void;
}

type TabType = 'overview' | 'residues' | 'binding-site' | 'ligand' | 'domains';

export default function ProteinViewer({
  structure,
  visualizationMode,
  onModeChange,
  selectedResidueId,
  onSelectResidue,
  selectedBindingSiteId,
  onSelectBindingSite,
  selectedDomainId,
  onSelectDomain
}: ProteinViewerProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const selectedResidue = structure.residues.find((r) => r.id === selectedResidueId);
  const selectedBindingSite = structure.bindingSites.find((b) => b.id === selectedBindingSiteId) || structure.bindingSites[0];

  return (
    <section
      id="explorer"
      className="w-full max-w-7xl mx-auto py-12 px-4 md:px-6 flex flex-col gap-8 text-white select-none"
      aria-label="Protein Structure Explorer"
    >
      {/* Explorer Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 font-mono text-xs text-[#e8702a] tracking-widest uppercase">
            <Atom className="w-4 h-4" />
            <span>Structure Explorer</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal font-sans tracking-tight text-white">
            {structure.title}
          </h2>
          <p className="text-sm text-white/60 font-sans max-w-3xl">
            {structure.organism} · wwPDB Entry <strong className="text-white font-mono">{structure.id}</strong>
          </p>
        </div>

        {/* Quick Metadata Badges */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80">
            {structure.resolution}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80">
            {structure.method}
          </span>
          <span className="px-3 py-1 rounded-full bg-[#e8702a]/15 border border-[#e8702a]/30 text-[#e8702a]">
            {structure.classification}
          </span>
        </div>
      </div>

      {/* 2-Column Responsive Layout: ~35% Detail & Tabs | ~65% Molecular Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (~35% Width): Structural Details & Analytical Panels */}
        <div className="lg:col-span-5 flex flex-col gap-6 bg-white/[0.02] border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
          {/* Analytical Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-black/60 rounded-2xl border border-white/10 font-sans text-xs">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 min-w-[70px] py-2 px-3 rounded-xl transition-all font-medium text-center ${
                activeTab === 'overview'
                  ? 'bg-white text-gray-950 font-semibold shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Overview
            </button>

            <button
              onClick={() => setActiveTab('residues')}
              className={`flex-1 min-w-[70px] py-2 px-3 rounded-xl transition-all font-medium text-center ${
                activeTab === 'residues'
                  ? 'bg-white text-gray-950 font-semibold shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Residues ({structure.residues.length})
            </button>

            <button
              onClick={() => setActiveTab('binding-site')}
              className={`flex-1 min-w-[80px] py-2 px-3 rounded-xl transition-all font-medium text-center ${
                activeTab === 'binding-site'
                  ? 'bg-white text-gray-950 font-semibold shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Binding Site
            </button>

            <button
              onClick={() => setActiveTab('ligand')}
              className={`flex-1 min-w-[65px] py-2 px-3 rounded-xl transition-all font-medium text-center ${
                activeTab === 'ligand'
                  ? 'bg-white text-gray-950 font-semibold shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Ligand
            </button>

            <button
              onClick={() => setActiveTab('domains')}
              className={`flex-1 min-w-[70px] py-2 px-3 rounded-xl transition-all font-medium text-center ${
                activeTab === 'domains'
                  ? 'bg-white text-gray-950 font-semibold shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Domains
            </button>
          </div>

          {/* Tab 1: Overview */}
          {activeTab === 'overview' && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-mono tracking-widest uppercase text-white/40">
                  Crystallographic Description
                </span>
                <p className="text-sm text-white/80 leading-relaxed font-sans font-normal">
                  {structure.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] font-mono uppercase text-white/40 block">UniProt Accession</span>
                  <span className="font-mono text-sm font-semibold text-white mt-1 block">
                    {structure.uniprotId || 'P0DTD1'}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] font-mono uppercase text-white/40 block">Primary Ligand</span>
                  <span className="font-mono text-sm font-semibold text-[#e8702a] mt-1 block truncate">
                    {structure.ligand ? structure.ligand.split(' ')[0] : 'None (Apo)'}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono tracking-wider uppercase text-white/50">
                    Active Visualization Layer
                  </span>
                  <span className="text-xs font-mono font-bold text-[#e8702a] uppercase">
                    {visualizationMode}
                  </span>
                </div>
                <p className="text-xs text-white/70">
                  {structure.visualization.revealLabel}
                </p>
              </div>
            </div>
          )}

          {/* Tab 2: Residues */}
          {activeTab === 'residues' && (
            <ResiduePanel
              residues={structure.residues}
              selectedResidueId={selectedResidueId}
              onSelectResidue={onSelectResidue}
              accentColor={structure.visualization.accentColor}
            />
          )}

          {/* Tab 3: Binding Site */}
          {activeTab === 'binding-site' && (
            <div className="flex flex-col gap-4">
              {structure.bindingSites.map((site) => (
                <div
                  key={site.id}
                  className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-[#e8702a] uppercase">
                        Catalytic Cavity
                      </span>
                      <h4 className="text-base font-medium text-white mt-0.5">{site.name}</h4>
                    </div>
                    {site.volume && (
                      <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-white/10 text-white/90">
                        {site.volume}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-white/70 leading-relaxed font-sans">{site.role}</p>

                  <div className="flex flex-col gap-1 pt-1">
                    <span className="text-[10px] font-mono uppercase text-white/40">Associated Residues</span>
                    <div className="flex flex-wrap gap-1.5">
                      {site.residues.map((resNum) => (
                        <button
                          key={resNum}
                          onClick={() => {
                            const match = structure.residues.find((r) => r.number === resNum);
                            if (match) onSelectResidue(match.id);
                          }}
                          className="px-2 py-0.5 rounded bg-white/10 hover:bg-[#e8702a] hover:text-white font-mono text-[11px] text-white/80 transition-colors"
                        >
                          {resNum}
                        </button>
                      ))}
                    </div>
                  </div>

                  {site.druggability && (
                    <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-white/10 text-white/60">
                      <span>Druggability Score</span>
                      <span className="font-bold text-[#e8702a]">{site.druggability}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Tab 4: Ligand */}
          {activeTab === 'ligand' && (
            <LigandPanel
              ligandDetails={structure.ligandDetails}
              onHighlightResidues={(resNums) => {
                const first = structure.residues.find((r) => resNums.includes(r.number));
                if (first) onSelectResidue(first.id);
              }}
            />
          )}

          {/* Tab 5: Domains */}
          {activeTab === 'domains' && (
            <AnalysisPanel
              structure={structure}
              selectedDomainId={selectedDomainId}
              onSelectDomain={onSelectDomain}
            />
          )}
        </div>

        {/* Right Column (~65% Width): High-Resolution Interactive Molecular Canvas */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Visualization Controls Pill */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-1">
              {(['structure', 'surface', 'binding-site', 'residues', 'ligand'] as VisualizationMode[]).map((mode) => {
                const isActive = visualizationMode === mode;
                return (
                  <button
                    key={mode}
                    onClick={() => onModeChange(mode)}
                    className={`px-3 py-1.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#e8702a] text-white font-bold shadow-md'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {mode.replace('-', ' ')}
                  </button>
                );
              })}
            </div>

            <div className="text-[11px] font-mono text-white/40 hidden sm:block">
              Click markers to inspect residues
            </div>
          </div>

          {/* 3D Structure Interactive Canvas Frame */}
          <div className="relative w-full aspect-[4/3] rounded-3xl bg-neutral-950 border border-white/15 overflow-hidden flex items-center justify-center shadow-2xl">
            {/* Ambient Background Glow matching structure accent */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20 blur-[100px]"
              style={{ backgroundColor: structure.visualization.accentColor }}
            />

            {/* Scientific Structure Vector Representation */}
            <svg
              viewBox="0 0 800 600"
              className="w-full h-full object-contain select-none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id="pocketHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={structure.visualization.accentColor} stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Protein Ribbon Backbone */}
              <g className="opacity-70 transition-opacity duration-300">
                <path
                  d="M180,420 C140,310 240,210 360,180 C480,150 540,240 620,210 C700,180 740,280 680,390 C620,490 480,520 360,480 Z"
                  stroke="#475569"
                  strokeWidth="22"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M260,340 C340,220 460,200 560,280 C640,350 580,460 440,460 C320,460 220,380 260,340 Z"
                  stroke="#64748b"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                {/* Secondary Alpha-Helices */}
                <path
                  d="M320,220 Q380,140 460,200 T580,260"
                  stroke="#94a3b8"
                  strokeWidth="8"
                  strokeDasharray="12 4"
                />
              </g>

              {/* Binding Site Active Envelope (Visible in binding-site or ligand mode) */}
              {(visualizationMode === 'binding-site' || visualizationMode === 'ligand' || selectedBindingSiteId) && (
                <g className="transition-all duration-300">
                  <circle cx="410" cy="295" r="140" fill="url(#pocketHalo)" />
                  <path
                    d="M340,260 C320,220 390,190 450,210 C510,230 530,290 490,340 C450,380 360,360 340,310 Z"
                    fill={structure.visualization.accentColor}
                    fillOpacity="0.25"
                    stroke={structure.visualization.accentColor}
                    strokeWidth="2.5"
                    strokeDasharray="6 3"
                  />
                  <text
                    x="370"
                    y="185"
                    fill={structure.visualization.accentColor}
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                    letterSpacing="0.1em"
                  >
                    CATALYTIC BINDING POCKET
                  </text>
                </g>
              )}

              {/* Co-crystallized Ligand (Visible in ligand mode) */}
              {(visualizationMode === 'ligand' || structure.ligandDetails) && (
                <g className="filter drop-shadow-[0_0_10px_rgba(232,112,42,0.7)]">
                  <line x1="380" y1="280" x2="420" y2="260" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
                  <line x1="420" y1="260" x2="450" y2="290" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="450" y1="290" x2="430" y2="330" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="380" cy="280" r="6" fill="#e8702a" stroke="#FFFFFF" strokeWidth="2" />
                  <circle cx="420" cy="260" r="7" fill="#FFFFFF" stroke="#e8702a" strokeWidth="2" />
                  <circle cx="450" cy="290" r="8" fill="#e8702a" stroke="#FFFFFF" strokeWidth="2" />
                  <circle cx="430" cy="330" r="6" fill="#38bdf8" stroke="#FFFFFF" strokeWidth="2" />
                </g>
              )}

              {/* Interactive Residue Coordinates Hotspots */}
              {structure.residues.map((res) => {
                const isSelected = res.id === selectedResidueId;
                const rx = res.coordinates ? (res.coordinates.x / 100) * 800 : 400;
                const ry = res.coordinates ? (res.coordinates.y / 100) * 600 : 300;

                return (
                  <g
                    key={res.id}
                    className="cursor-pointer group"
                    onClick={() => onSelectResidue(isSelected ? null : res.id)}
                  >
                    {/* Glowing Selection Ring */}
                    {isSelected && (
                      <circle
                        cx={rx}
                        cy={ry}
                        r="18"
                        fill="none"
                        stroke="#e8702a"
                        strokeWidth="2"
                        strokeDasharray="4 2"
                        className="animate-spin origin-center"
                      />
                    )}

                    {/* Node Dot */}
                    <circle
                      cx={rx}
                      cy={ry}
                      r={isSelected ? 8 : 5}
                      fill={isSelected ? '#e8702a' : '#FFFFFF'}
                      stroke={isSelected ? '#FFFFFF' : '#334155'}
                      strokeWidth="2"
                      className="transition-transform duration-200 group-hover:scale-125"
                    />

                    {/* Residue Label */}
                    <text
                      x={rx + 12}
                      y={ry + 4}
                      fill={isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.7)'}
                      fontSize={isSelected ? '12' : '10'}
                      fontFamily="monospace"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      className="transition-colors duration-200 group-hover:fill-white"
                    >
                      {res.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Overlay Status Badge */}
            <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{structure.id} · {structure.resolution}</span>
              {selectedResidue && (
                <>
                  <span className="text-white/30">|</span>
                  <span className="text-[#e8702a] font-bold">{selectedResidue.name} selected</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
