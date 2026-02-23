import React, { createContext, useContext, useState, useEffect } from 'react';
import type { SimulationResult } from '../types/simulation';
import { simulationApi } from '../api/simulations';

interface SimulationContextType {
    simulations: SimulationResult[];
    activeSimulation: SimulationResult | null;
    loading: boolean;
    error: string | null;
    runSimulation: (params: any) => Promise<SimulationResult>;
    setActiveSimulation: (sim: SimulationResult | null) => void;
    loadSimulations: () => Promise<void>;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export const SimulationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [simulations, setSimulations] = useState<SimulationResult[]>([]);
    const [activeSimulation, setActiveSimulation] = useState<SimulationResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadSimulations = async () => {
        setLoading(true);
        try {
            const data = await simulationApi.getAll();
            setSimulations(data);
        } catch (err) {
            setError('Failed to load simulations');
        } finally {
            setLoading(false);
        }
    };

    const runSimulation = async (params: any) => {
        setLoading(true);
        setError(null);
        try {
            const result = await simulationApi.create(params);
            const updated = [result, ...simulations];
            setSimulations(updated);
            localStorage.setItem('simulations', JSON.stringify(updated));
            setActiveSimulation(result);
            return result;
        } catch (err) {
            setError('Simulation failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadSimulations();
    }, []);

    return (
        <SimulationContext.Provider value={{
            simulations,
            activeSimulation,
            loading,
            error,
            runSimulation,
            setActiveSimulation,
            loadSimulations
        }}>
            {children}
        </SimulationContext.Provider>
    );
};

export const useSimulation = () => {
    const context = useContext(SimulationContext);
    if (context === undefined) {
        throw new Error('useSimulation must be used within a SimulationProvider');
    }
    return context;
};
