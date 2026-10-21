'use client';

import React, { useState } from 'react';
import { useStructure } from './hooks/useStructure';
import ProteinHero from './components/proteus/ProteinHero';
import ProteinViewer from './components/proteus/ProteinViewer';
import StructureSearch from './components/proteus/StructureSearch';
import Footer from './components/proteus/Footer';

export default function MainPage() {
  const {
    allStructures,
    selectedStructureId,
    selectedStructure,
    selectStructure,
    visualizationMode,
    setVisualizationMode,
    selectedResidueId,
    selectResidue,
    selectedBindingSiteId,
    selectBindingSite,
    selectedDomainId,
    selectDomain,
    searchQuery,
    setSearchQuery,
    filteredStructures
  } = useStructure('6LU7');

  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  return (
    <div
      className="min-h-screen bg-black text-white tracking-[-0.02em] flex flex-col selection:bg-[#e8702a]/30 selection:text-white"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* 1. Flagship Full-Screen Hero Experience */}
      <ProteinHero
        structure={selectedStructure}
        allStructures={allStructures}
        onSelectStructure={selectStructure}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* 2. Deep Interactive Structure Explorer Section */}
      <ProteinViewer
        structure={selectedStructure}
        visualizationMode={visualizationMode}
        onModeChange={setVisualizationMode}
        selectedResidueId={selectedResidueId}
        onSelectResidue={selectResidue}
        selectedBindingSiteId={selectedBindingSiteId}
        onSelectBindingSite={selectBindingSite}
        selectedDomainId={selectedDomainId}
        onSelectDomain={selectDomain}
      />

      {/* 3. Global Structure Search Modal */}
      <StructureSearch
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filteredStructures={filteredStructures}
        selectedStructureId={selectedStructureId}
        onSelectStructure={selectStructure}
      />

      {/* 4. Minimal Scientific Footer */}
      <Footer onOpenSearch={() => setIsSearchOpen(true)} />
    </div>
  );
}
