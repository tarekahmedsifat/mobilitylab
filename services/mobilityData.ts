
import { Material, CarrierType, DataPoint } from '../types';
import { MOBILITY_PARAMS, CONCENTRATION_RANGE } from '../constants';

/**
 * Calculates mobility using the Caughey-Thomas model.
 */
export function calculateMobility(n: number, material: Material, carrier: CarrierType): number {
  const params = MOBILITY_PARAMS[material][carrier === 'Electron' ? 'electron' : 'hole'];
  return params.muMin + (params.muMax - params.muMin) / (1 + Math.pow(n / params.nRef, params.alpha));
}

/**
 * Generates an array of data points for a specific material and carrier over the concentration range.
 */
export function generateCurve(material: Material, carrier: CarrierType): DataPoint[] {
  const points: DataPoint[] = [];
  const logMin = Math.log10(CONCENTRATION_RANGE.min);
  const logMax = Math.log10(CONCENTRATION_RANGE.max);
  const step = (logMax - logMin) / (CONCENTRATION_RANGE.steps - 1);

  for (let i = 0; i < CONCENTRATION_RANGE.steps; i++) {
    const n = Math.pow(10, logMin + i * step);
    const mobility = calculateMobility(n, material, carrier);
    points.push({ n, mobility, material, carrier });
  }

  return points;
}
