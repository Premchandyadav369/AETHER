'use client';

import React, { useState } from 'react';
import { VISUAL_ASSETS, VisualAssetItem } from '../../data/aetherV10Data';
import { Image as ImageIcon, ZoomIn, Download, X, Eye, Maximize2 } from 'lucide-react';

export default function VisualizationsGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeAsset, setActiveAsset] = useState<VisualAssetItem | null>(null);

  const categories = ['All', 'Benchmark', 'Target', 'Explainability', 'Chemical Space', 'Distribution'];

  const filteredAssets = selectedCategory === 'All'
    ? VISUAL_ASSETS
    : VISUAL_ASSETS.filter((a) => a.category === selectedCategory);

  const handleDownload = (asset: VisualAssetItem) => {
    const link = document.createElement('a');
    link.href = asset.filename;
    link.download = `${asset.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full flex flex-col gap-8 text-white select-none">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#e8702a] uppercase mb-2">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Research Asset Repository</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-normal font-sans tracking-tight text-white">
            Publication Figures & Visualizations
          </h2>
          <p className="text-sm text-white/60 font-sans mt-1">
            Verified scientific plots, ROC curves, confusion matrices, SHAP attributions, and chemical space projections.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 font-mono text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-gray-950 font-bold shadow-sm'
                  : 'bg-white/5 text-white/60 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Visualization Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssets.map((asset) => (
          <div
            key={asset.id}
            onClick={() => setActiveAsset(asset)}
            className="p-4 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between gap-3 cursor-pointer group shadow-lg"
          >
            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-black border border-white/5 flex items-center justify-center">
              <img
                src={asset.filename}
                alt={asset.title}
                className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <span className="p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-[#e8702a]">
                  {asset.category}
                </span>
                <span className="text-[10px] font-mono text-white/40">PNG Figure</span>
              </div>
              <h4 className="font-medium text-sm text-white group-hover:text-[#e8702a] transition-colors leading-snug">
                {asset.title}
              </h4>
              <p className="text-xs text-white/50 font-sans line-clamp-2 mt-0.5">
                {asset.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeAsset && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200"
          onClick={() => setActiveAsset(null)}
        >
          <div
            className="w-full max-w-5xl bg-neutral-950 border border-white/20 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-white max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono text-[#e8702a] uppercase tracking-wider">
                  {activeAsset.category} Figure
                </span>
                <h3 className="font-bold text-lg text-white mt-0.5">{activeAsset.title}</h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownload(activeAsset)}
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Download Image"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </button>

                <button
                  onClick={() => setActiveAsset(null)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative w-full aspect-[16/10] bg-black rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center">
              <img
                src={activeAsset.filename}
                alt={activeAsset.title}
                className="w-full h-full object-contain p-2"
              />
            </div>

            <p className="text-xs text-white/70 font-sans leading-relaxed">
              {activeAsset.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
