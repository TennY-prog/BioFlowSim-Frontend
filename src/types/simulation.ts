export type RiskLevel = 'low' | 'medium' | 'high';

export interface SimulationParameters {
  hydrocarbonBiodegradation: {
    oilConcentration: number;
    nitrateLevel: number;
    sulfateLevel: number;
    temperature: number;
  };
  reservoirSouring: {
    sulfateConcentration: number;
    srBActivity: number;
    initialH2S: number;
  };
  microbialCorrosion: {
    phLevel: number;
    flowVelocity: number;
    microbialCount: number;
  };
  waterTreatment: {
    biocideConcentration: number;
    contactTime: number;
    efficiency: number;
  };
}

export interface TimeSeriesPoint {
  time: number;
  value: number;
  unit: string;
}

export interface SimulationResult {
  id: string;
  name: string;
  timestamp: string;
  parameters: SimulationParameters;
  data: {
    degradationRate: TimeSeriesPoint[];
    h2sConcentration: TimeSeriesPoint[];
    corrosionRate: TimeSeriesPoint[];
    treatmentEfficiency: TimeSeriesPoint[];
  };
  risks: {
    biodegradation: RiskLevel;
    souring: RiskLevel;
    corrosion: RiskLevel;
    environment: RiskLevel;
  };
  kpis: {
    totalOilDegraded: number;
    peakH2S: number;
    corrosionRiskIndex: number;
    complianceScore: number;
  };
}
