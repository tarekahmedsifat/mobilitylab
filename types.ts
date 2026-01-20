
export type Material = 'Si' | 'Ge' | 'GaAs';
export type CarrierType = 'Electron' | 'Hole';

export interface MobilityParameters {
  muMin: number;
  muMax: number;
  nRef: number;
  alpha: number;
}

export interface MaterialParameters {
  electron: MobilityParameters;
  hole: MobilityParameters;
}

export interface DataPoint {
  n: number;
  mobility: number;
  material: Material;
  carrier: CarrierType;
}

export interface InteractionState {
  hovered: DataPoint | null;
  selected: DataPoint | null;
}

export interface MaterialVisibility {
  Si: boolean;
  Ge: boolean;
  GaAs: boolean;
}

export interface CarrierVisibility {
  Electron: boolean;
  Hole: boolean;
}
