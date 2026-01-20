
import { Material, MaterialParameters } from './types';

/**
 * Parameters for the Caughey-Thomas mobility model at T = 300K.
 * mu(N) = muMin + (muMax - muMin) / (1 + (N / nRef)^alpha)
 * Standard values sourced from semiconductor textbooks (e.g., Sze, Pierret).
 */
export const MOBILITY_PARAMS: Record<Material, MaterialParameters> = {
  Si: {
    electron: { muMin: 92, muMax: 1360, nRef: 1.3e17, alpha: 0.91 },
    hole: { muMin: 47.7, muMax: 495, nRef: 1.9e17, alpha: 0.76 },
  },
  Ge: {
    electron: { muMin: 800, muMax: 3900, nRef: 1e17, alpha: 0.7 },
    hole: { muMin: 450, muMax: 1900, nRef: 1e17, alpha: 0.7 },
  },
  GaAs: {
    electron: { muMin: 1000, muMax: 8500, nRef: 1.7e17, alpha: 0.55 },
    hole: { muMin: 50, muMax: 400, nRef: 1e17, alpha: 0.5 },
  },
};

export const COLORS = {
  Si: {
    Electron: '#3b82f6', // blue-500
    Hole: '#60a5fa',     // blue-400
  },
  Ge: {
    Electron: '#10b981', // emerald-500
    Hole: '#34d399',     // emerald-400
  },
  GaAs: {
    Electron: '#f43f5e', // rose-500
    Hole: '#fb7185',     // rose-400
  },
};

export const CONCENTRATION_RANGE = {
  min: 1e14,
  max: 1e19,
  steps: 100,
};
