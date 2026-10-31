"""
AETHER Active Learning Core: Batch Query Diversity Clusterer (w9_108)
Implement k-means clustering on high-uncertainty candidates to avoid redundant assay recommendations
"""

import math
import numpy as np
from typing import Dict, List, Any, Optional, Tuple

class BatchQueryDiversityClustererEngineW9108:
    """Implement k-means clustering on high-uncertainty candidates to avoid redundant assay recommendations."""
    
    def __init__(self, mc_samples: int = 20):
        self.mc_samples = mc_samples
        self.version = "w9_108"
        
    def compute_bald_score(self, mc_probs: np.ndarray) -> float:
        """
        Compute BALD: I(y; W | x) = H(y | x) - E[H(y | x, W)].
        mc_probs: (N_samples,) probability vector.
        """
        mean_p = float(np.mean(mc_probs))
        mean_p = np.clip(mean_p, 1e-6, 1.0 - 1e-6)
        total_entropy = -(mean_p * np.log2(mean_p) + (1.0 - mean_p) * np.log2(1.0 - mean_p))
        
        individual_entropies = []
        for p in mc_probs:
            p = np.clip(p, 1e-6, 1.0 - 1e-6)
            ent = -(p * np.log2(p) + (1.0 - p) * np.log2(1.0 - p))
            individual_entropies.append(ent)
            
        expected_entropy = float(np.mean(individual_entropies))
        bald_score = max(0.0, total_entropy - expected_entropy)
        return float(bald_score)
