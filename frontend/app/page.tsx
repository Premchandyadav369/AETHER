'use client';

import React from 'react';
import { useTab, SectionTab } from './TabContext';
import ProteinHero from './components/proteus/ProteinHero';
import BeginnerGuideHub from './components/BeginnerGuideHub';
import ExecutiveDashboard from './components/ExecutiveDashboard';
import PipelineWorkspace from './components/PipelineWorkspace';
import PrecisionMedicineLab from './components/PrecisionMedicineLab';
import DigitalTwinSimulator from './components/DigitalTwinSimulator';
import MedicinalChemistStudio from './components/MedicinalChemistStudio';
import GlobalIntelligenceCenter from './components/GlobalIntelligenceCenter';
import QuantumPharmaLab from './components/QuantumPharmaLab';
import DeNovoGenerator from './components/DeNovoGenerator';
import ProteinExplorer from './components/ProteinExplorer';
import DockingStudio from './components/DockingStudio';
import Interactive3DBindingStudio from './components/Interactive3DBindingStudio';
import DynamicsDashboard from './components/DynamicsDashboard';
import ModelZoo from './components/ModelZoo';
import DeNovoLeadExplorer from './components/DeNovoLeadExplorer';
import DatasetManager from './components/DatasetManager';
import CandidateRanking from './components/CandidateRanking';
import ChemicalSpaceExplorer from './components/ChemicalSpaceExplorer';
import AdmetCenter from './components/AdmetCenter';
import ExplainabilityCenter from './components/ExplainabilityCenter';
import ScientificPublicationStudio from './components/ScientificPublicationStudio';
import ReportGenerator from './components/ReportGenerator';
import ExperimentManager from './components/ExperimentManager';
import SettingsPage from './components/SettingsPage';
import { Sparkles, Command, HelpCircle, Bot, Zap, ArrowRight, Atom } from 'lucide-react';

export default function MainPage() {
  const { activeTab, setActiveTab, userMode, setUserMode, setIsCommandPaletteOpen, setIsCopilotOpen, setSelectedProtein } = useTab();

  // Full-screen PROTEUS Flagship Hero
  if (activeTab === 'proteus') {
    return (
      <ProteinHero
        onExplore={(st) => {
          setSelectedProtein(st.pdbId);
          setActiveTab('proteins');
        }}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto pb-16">
      {/* Top PROTEUS Sub-Header & Workstation Status Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-3.5 px-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl text-xs font-mono text-white/70 shadow-2xl">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('proteus')}
            className="flex items-center gap-2 text-white hover:text-[#e8702a] transition-colors group"
          >
            <div className="w-2 h-2 rounded-full bg-[#e8702a] animate-pulse" />
            <span className="font-playfair italic text-sm font-semibold tracking-normal text-white group-hover:text-[#e8702a]">
              PROTEUS
            </span>
            <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase">
              WORKSTATION
            </span>
          </button>

          <span className="text-white/20">|</span>
          <span className="text-white/50 text-[11px]">
            Mode: <strong className="text-[#e8702a] uppercase">{userMode}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setUserMode(userMode === 'beginner' ? 'expert' : 'beginner')}
            className="px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 transition-colors font-medium text-[11px]"
          >
            Switch to {userMode === 'beginner' ? 'Expert Mode' : 'Beginner Guided Mode'}
          </button>

          <button
            onClick={() => setIsCommandPaletteOpen(true)}
            className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 flex items-center gap-1.5 text-[11px]"
            title="Command Palette (Ctrl+K)"
          >
            <Command className="w-3 h-3 text-[#e8702a]" />
            <span>Search</span>
            <kbd className="px-1 py-0.5 rounded bg-white/10 text-white/60 text-[9px]">Ctrl+K</kbd>
          </button>

          <button
            onClick={() => setIsCopilotOpen(true)}
            className="px-3.5 py-1.5 rounded-full bg-[#e8702a] hover:bg-[#d2611f] font-semibold text-white flex items-center gap-1.5 text-[11px] shadow-lg shadow-[#e8702a]/20 transition-all active:scale-95"
          >
            <Bot className="w-3.5 h-3.5 fill-current" />
            <span>AI Copilot</span>
          </button>
        </div>
      </div>

      {/* Beginner Wizard Banner if active */}
      {userMode === 'beginner' && (
        <div className="p-4 rounded-2xl bg-white/[0.04] border border-[#e8702a]/30 text-xs font-mono text-white/80 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-5 h-5 text-[#e8702a] shrink-0" />
            <div>
              <span className="font-bold text-white block">PROTEUS Beginner Guided Discovery Journey</span>
              <span className="text-white/60">1. Pick protein lock → 2. Sample chemical candidate keys → 3. Test 3D binding affinity</span>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('beginner')}
            className="px-4 py-2 rounded-full bg-[#e8702a] hover:bg-[#d2611f] text-white font-bold text-xs flex items-center gap-1.5 shrink-0 transition-all shadow-md"
          >
            <span>Open Beginner Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Render Active Workstation Module with unified PROTEUS Theme */}
      {activeTab === 'beginner' && <BeginnerGuideHub />}
      {activeTab === 'executive' && <ExecutiveDashboard />}
      {activeTab === 'workspace' && <PipelineWorkspace />}
      {activeTab === 'precision' && <PrecisionMedicineLab />}
      {activeTab === 'digitaltwin' && <DigitalTwinSimulator />}
      {activeTab === 'medchemist' && <MedicinalChemistStudio />}
      {activeTab === 'intelligence' && <GlobalIntelligenceCenter />}
      {activeTab === 'quantum' && <QuantumPharmaLab />}
      {activeTab === 'generator' && <DeNovoGenerator />}
      {activeTab === 'proteins' && <ProteinExplorer />}
      {activeTab === 'docking' && <Interactive3DBindingStudio />}
      {activeTab === 'dynamics' && <DynamicsDashboard />}
      {activeTab === 'models' && <ModelZoo />}
      {activeTab === 'datasets' && <DeNovoLeadExplorer />}
      {activeTab === 'ranking' && <CandidateRanking />}
      {activeTab === 'chemspace' && <ChemicalSpaceExplorer />}
      {activeTab === 'admet' && <AdmetCenter />}
      {activeTab === 'explain' && <ExplainabilityCenter />}
      {activeTab === 'report' && <ScientificPublicationStudio />}
      {activeTab === 'experiments' && <ExperimentManager />}
      {activeTab === 'settings' && <SettingsPage />}
    </div>
  );
}
