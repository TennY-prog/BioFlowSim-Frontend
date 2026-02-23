import type { SimulationParameters, SimulationResult, RiskLevel } from '../types/simulation';
// import client from './client'; // Keeping for future real API integration, but commented to fix lint


// Generate mock data for visualization
const generateMockTimeSeries = (points: number, base: number, volatility: number, unit: string) => {
    return Array.from({ length: points }, (_, i) => ({
        time: i * 2, // every 2 hours
        value: Math.max(0, base + Math.sin(i / 5) * base * 0.5 + (Math.random() - 0.5) * volatility),
        unit
    }));
};

const determineRisk = (val: number, thresholds: [number, number]): RiskLevel => {
    if (val < thresholds[0]) return 'low';
    if (val < thresholds[1]) return 'medium';
    return 'high';
};

export const simulationApi = {
    create: async (params: SimulationParameters): Promise<SimulationResult> => {
        // In a real app, this would be:
        // const response = await client.post('/simulations', params);
        // return response.data;

        // Simulating API latency
        await new Promise(resolve => setTimeout(resolve, 1500));

        const id = Math.random().toString(36).substr(2, 9);

        // Logic to determine risks based on input parameters (pseudo-simulation)
        const peakH2S = params.reservoirSouring.sulfateConcentration * 0.15 + params.reservoirSouring.srBActivity * 0.05;
        const corrosionRate = (14 - params.microbialCorrosion.phLevel) * 0.2 + params.microbialCorrosion.microbialCount * 0.01;

        return {
            id,
            name: `Simulation_${id}`,
            timestamp: new Date().toISOString(),
            parameters: params,
            data: {
                degradationRate: generateMockTimeSeries(24, 45, 10, 'mg/L/h'),
                h2sConcentration: generateMockTimeSeries(24, peakH2S, 5, 'ppm'),
                corrosionRate: generateMockTimeSeries(24, corrosionRate, 0.1, 'mm/y'),
                treatmentEfficiency: generateMockTimeSeries(24, params.waterTreatment.efficiency, 5, '%'),
            },
            risks: {
                biodegradation: determineRisk(params.hydrocarbonBiodegradation.oilConcentration, [50, 200]),
                souring: determineRisk(peakH2S, [10, 50]),
                corrosion: determineRisk(corrosionRate, [0.5, 2.0]),
                environment: determineRisk(params.waterTreatment.efficiency, [95, 80]), // Efficiency is better when high
            },
            kpis: {
                totalOilDegraded: 450.5,
                peakH2S,
                corrosionRiskIndex: corrosionRate * 1.5,
                complianceScore: params.waterTreatment.efficiency > 90 ? 98 : 75,
            }
        };
    },

    getAll: async (): Promise<SimulationResult[]> => {
        // const response = await client.get('/simulations');
        // return response.data;

        // For now, return empty or dummy list
        const saved = localStorage.getItem('simulations');
        return saved ? JSON.parse(saved) : [];
    },

    getById: async (id: string): Promise<SimulationResult> => {
        const saved = localStorage.getItem('simulations');
        const list: SimulationResult[] = saved ? JSON.parse(saved) : [];
        const found = list.find(s => s.id === id);
        if (!found) throw new Error('Simulation not found');
        return found;
    }
};
