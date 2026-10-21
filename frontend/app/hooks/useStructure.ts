'use client';

import { useState, useMemo, useCallback } from 'react';
import { ProteinStructure, VisualizationMode, Residue, BindingSite, ProteinDomain } from '../types/structure';
import { STRUCTURES_DATA, getStructureById, searchStructures } from '../data/structures';

export function useStructure(initialStructureId: string = '6LU7') {
  const [selectedStructureId, setSelectedStructureId] = useState<string>(initialStructureId);
  const [visualizationMode, setVisualizationMode] = useState<VisualizationMode>('structure');
  const [selectedResidueId, setSelectedResidueId] = useState<string | null>(null);
  const [selectedBindingSiteId, setSelectedBindingSiteId] = useState<string | null>(null);
  const [selectedDomainId, setSelectedDomainId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected structure derived strictly from single source of truth
  const selectedStructure: ProteinStructure = useMemo(() => {
    return getStructureById(selectedStructureId);
  }, [selectedStructureId]);

  // Handle structure selection with clean state resets (No stale metadata!)
  const selectStructure = useCallback(
    (newId: string) => {
      const target = getStructureById(newId);
      setSelectedStructureId(target.id);

      // Check if previously selected residue exists in new structure; if not, reset to null
      setSelectedResidueId((prevResId) => {
        if (!prevResId) return null;
        const exists = target.residues.some((r) => r.id === prevResId);
        return exists ? prevResId : null;
      });

      // Check if previously selected binding site exists in new structure
      setSelectedBindingSiteId((prevSiteId) => {
        if (!prevSiteId) return null;
        const exists = target.bindingSites.some((b) => b.id === prevSiteId);
        return exists ? prevSiteId : null;
      });

      // Check if previously selected domain exists in new structure
      setSelectedDomainId((prevDomId) => {
        if (!prevDomId) return null;
        const exists = target.domains.some((d) => d.id === prevDomId);
        return exists ? prevDomId : null;
      });
    },
    []
  );

  // Selected residue object
  const selectedResidue = useMemo(() => {
    if (!selectedResidueId) return null;
    return selectedStructure.residues.find((r) => r.id === selectedResidueId) || null;
  }, [selectedStructure, selectedResidueId]);

  // Selected binding site object
  const selectedBindingSite = useMemo(() => {
    if (!selectedBindingSiteId) return null;
    return selectedStructure.bindingSites.find((b) => b.id === selectedBindingSiteId) || null;
  }, [selectedStructure, selectedBindingSiteId]);

  // Selected domain object
  const selectedDomain = useMemo(() => {
    if (!selectedDomainId) return null;
    return selectedStructure.domains.find((d) => d.id === selectedDomainId) || null;
  }, [selectedStructure, selectedDomainId]);

  // Filtered structures for live search
  const filteredStructures = useMemo(() => {
    return searchStructures(searchQuery);
  }, [searchQuery]);

  const selectResidue = useCallback((resId: string | null) => {
    setSelectedResidueId(resId);
    if (resId) {
      setVisualizationMode('residues');
    }
  }, []);

  const selectBindingSite = useCallback((siteId: string | null) => {
    setSelectedBindingSiteId(siteId);
    if (siteId) {
      setVisualizationMode('binding-site');
    }
  }, []);

  const selectDomain = useCallback((domId: string | null) => {
    setSelectedDomainId(domId);
  }, []);

  return {
    allStructures: STRUCTURES_DATA,
    selectedStructureId,
    selectedStructure,
    selectStructure,
    visualizationMode,
    setVisualizationMode,
    selectedResidueId,
    selectedResidue,
    selectResidue,
    selectedBindingSiteId,
    selectedBindingSite,
    selectBindingSite,
    selectedDomainId,
    selectedDomain,
    selectDomain,
    searchQuery,
    setSearchQuery,
    filteredStructures
  };
}
