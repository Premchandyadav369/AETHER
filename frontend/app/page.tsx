'use client';

import React, { useState, useEffect } from 'react';
import GlobalHeader, { AetherNavRoute } from './components/aether/GlobalHeader';
import LandingHero from './components/aether/LandingHero';
import PlatformPipeline from './components/aether/PlatformPipeline';
import ResultsView from './components/aether/ResultsView';
import TargetExplorer from './components/aether/TargetExplorer';
import Target3DExplainability from './components/aether/Target3DExplainability';
import MoleculesGallery from './components/aether/MoleculesGallery';
import BenchmarksView from './components/aether/BenchmarksView';
import ModelComparison from './components/aether/ModelComparison';
import DatasetsView from './components/aether/DatasetsView';
import VisualizationsGallery from './components/aether/VisualizationsGallery';
import MethodologyView from './components/aether/MethodologyView';
import LimitationsView from './components/aether/LimitationsView';
import ScientificFooter from './components/aether/ScientificFooter';
import { Search, X, ChevronRight, Atom, BarChart3, Database, ShieldAlert, Cpu } from 'lucide-react';
import { TARGETS_DATA } from './data/aetherV10Data';

export default function MainPage() {
  const [currentRoute, setCurrentRoute] = useState<AetherNavRoute | 'explainability' | 'comparison' | 'datasets'>('home');
  const [activeTargetId, setActiveTargetId] = useState<string>('egfr');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Keyboard shortcut for Cmd/Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (route: AetherNavRoute) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenExplainability = (targetId: string) => {
    setActiveTargetId(targetId);
    setCurrentRoute('explainability');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenComparison = () => {
    setCurrentRoute('comparison');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Search Results Filtering
  const filteredTargets = TARGETS_DATA.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.pdbId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.proteinClass.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.referenceLigand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="min-h-screen bg-black text-white flex flex-col selection:bg-[#e8702a]/30 selection:text-white"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Global Fixed Navigation Header */}
      <GlobalHeader
        currentRoute={currentRoute as AetherNavRoute}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full">
        {/* ROUTE 1: HOME (Landing Experience) */}
        {currentRoute === 'home' && (
          <div className="flex flex-col">
            <LandingHero
              onExplorePlatform={() => handleNavigate('platform')}
              onViewResults={() => handleNavigate('results')}
              onSelectTarget={handleOpenExplainability}
            />

            {/* Quick Preview Sections on Landing */}
            <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-16 flex flex-col gap-20">
              <PlatformPipeline
                onNavigateToTarget={(tid) => {
                  setActiveTargetId(tid);
                  setCurrentRoute('targets');
                }}
                onNavigateToMolecules={() => handleNavigate('molecules')}
                onNavigateToExplainability={handleOpenExplainability}
              />

              <TargetExplorer
                onSelectTarget={(tid) => {
                  setActiveTargetId(tid);
                  setCurrentRoute('targets');
                }}
                onOpenExplainability={handleOpenExplainability}
              />
            </div>
          </div>
        )}

        {/* Other Routes Container */}
        {currentRoute !== 'home' && (
          <div className="max-w-7xl mx-auto w-full px-4 md:px-8 pt-24 pb-16">
            {/* ROUTE 2: PLATFORM */}
            {currentRoute === 'platform' && (
              <PlatformPipeline
                onNavigateToTarget={(tid) => {
                  setActiveTargetId(tid);
                  setCurrentRoute('targets');
                }}
                onNavigateToMolecules={() => handleNavigate('molecules')}
                onNavigateToExplainability={handleOpenExplainability}
              />
            )}

            {/* ROUTE 3: RESULTS */}
            {currentRoute === 'results' && (
              <ResultsView
                onOpenVisualizations={() => setCurrentRoute('visualizations')}
                onOpenBenchmarks={() => setCurrentRoute('benchmarks')}
                onOpenTarget={handleOpenExplainability}
              />
            )}

            {/* ROUTE 4: VISUALIZATIONS */}
            {currentRoute === 'visualizations' && (
              <VisualizationsGallery />
            )}

            {/* ROUTE 5: TARGETS */}
            {currentRoute === 'targets' && (
              <TargetExplorer
                onSelectTarget={(tid) => {
                  setActiveTargetId(tid);
                }}
                onOpenExplainability={handleOpenExplainability}
              />
            )}

            {/* ROUTE 6: 3D EXPLAINABILITY */}
            {currentRoute === 'explainability' && (
              <Target3DExplainability
                initialTargetId={activeTargetId}
                onBackToTargets={() => setCurrentRoute('targets')}
              />
            )}

            {/* ROUTE 7: MOLECULES */}
            {currentRoute === 'molecules' && (
              <MoleculesGallery
                initialTab="generation"
                onNavigateToTarget={(tid) => {
                  setActiveTargetId(tid);
                  setCurrentRoute('targets');
                }}
              />
            )}

            {/* ROUTE 8: BENCHMARKS */}
            {currentRoute === 'benchmarks' && (
              <BenchmarksView
                onOpenComparison={handleOpenComparison}
                onOpenVisualizations={() => setCurrentRoute('visualizations')}
              />
            )}

            {/* ROUTE 9: MODEL COMPARISON */}
            {currentRoute === 'comparison' && (
              <ModelComparison onBackToBenchmarks={() => setCurrentRoute('benchmarks')} />
            )}

            {/* ROUTE 10: DATASETS */}
            {currentRoute === 'datasets' && (
              <DatasetsView />
            )}

            {/* ROUTE 11: METHODOLOGY */}
            {currentRoute === 'methodology' && (
              <MethodologyView />
            )}

            {/* ROUTE 12: LIMITATIONS */}
            {currentRoute === 'limitations' && (
              <LimitationsView />
            )}
          </div>
        )}
      </main>

      {/* Global Command Palette / Search Modal */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[130] flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsSearchOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-2xl bg-neutral-950 border border-white/15 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-3 flex-1">
                <Search className="w-5 h-5 text-[#e8702a]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search targets, PDB IDs (1M17, 1UWH), benchmarks, or SMILES..."
                  className="w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none font-sans"
                  autoFocus
                />
              </div>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Command Shortcuts */}
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  handleNavigate('platform');
                }}
                className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                Platform Pipeline
              </button>
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  handleNavigate('benchmarks');
                }}
                className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                Benchmarks
              </button>
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  handleNavigate('molecules');
                }}
                className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                Molecules
              </button>
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  handleNavigate('limitations');
                }}
                className="px-2.5 py-1 rounded-full bg-[#e8702a]/20 text-[#e8702a] hover:bg-[#e8702a]/30 transition-colors"
              >
                Limitations
              </button>
            </div>

            {/* Target Matches */}
            <div className="flex flex-col gap-2 max-h-[50vh] overflow-y-auto pr-1">
              <span className="text-[10px] font-mono tracking-widest uppercase text-white/40">
                Matching Targets ({filteredTargets.length})
              </span>
              {filteredTargets.length === 0 ? (
                <div className="py-8 text-center text-white/40 text-xs font-mono">
                  No matching targets found for "{searchQuery}".
                </div>
              ) : (
                filteredTargets.map((target) => (
                  <button
                    key={target.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      handleOpenExplainability(target.id);
                    }}
                    className="w-full text-left p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.06] hover:border-white/15 transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-white group-hover:text-[#e8702a] transition-colors">
                          {target.name}
                        </span>
                        <span className="font-mono text-[10px] text-white/40">PDB {target.pdbId}</span>
                      </div>
                      <span className="text-xs text-white/60 font-sans">{target.fullName}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Global Scientific Footer */}
      <ScientificFooter onNavigate={handleNavigate} />
    </div>
  );
}
