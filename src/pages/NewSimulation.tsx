import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { simulationSchema } from '../utils/validators';
import type { SimulationFormValues } from '../utils/validators';
import { useSimulation } from '../context/SimulationContext';
import ParameterInput from '../components/simulations/ParameterInput';

const NewSimulation: React.FC = () => {
    const { runSimulation, loading } = useSimulation();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'bio' | 'sour' | 'corr' | 'treat'>('bio');

    const methods = useForm<SimulationFormValues>({
        resolver: yupResolver(simulationSchema),
        defaultValues: {
            name: `SIM_OP_${new Date().getTime().toString().slice(-5)}`,
            hydrocarbonBiodegradation: { oilConcentration: 100, nitrateLevel: 10, sulfateLevel: 50, temperature: 45 },
            reservoirSouring: { sulfateConcentration: 200, srBActivity: 2, initialH2S: 5 },
            microbialCorrosion: { phLevel: 7, flowVelocity: 1.5, microbialCount: 1000 },
            waterTreatment: { biocideConcentration: 50, contactTime: 2, efficiency: 95 }
        }
    });

    const onSubmit = async (data: SimulationFormValues) => {
        try {
            const result = await runSimulation(data);
            navigate(`/results/${result.id}`);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="flex-col gap-lg">
            <header style={{ borderBottom: '1px solid rgba(6, 182, 212, 0.2)', paddingBottom: 'var(--spacing-md)' }}>
                <h1 className="title-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>Initialize Simulation</h1>
                <p style={{ color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', marginTop: 'var(--spacing-xs)' }}>
                    &gt; Configure environmental and biochemical logic parameters.
                </p>
            </header>

            <FormProvider {...methods}>
                <form onSubmit={methods.handleSubmit(onSubmit)} className="flex-col gap-lg">
                    <div className="card">
                        <label>Simulation Project Designation</label>
                        <input {...methods.register('name')} placeholder="Enter simulation code..." />
                        {methods.formState.errors.name && <p style={{ color: 'var(--status-high)', fontSize: '0.875rem', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>[ERR] {methods.formState.errors.name.message}</p>}
                    </div>

                    <div className="flex gap-lg">
                        <div className="card" style={{ flex: '0 0 250px', padding: 'var(--spacing-md)' }}>
                            <div className="flex-col gap-xs">
                                {(['bio', 'sour', 'corr', 'treat'] as const).map(tab => (
                                    <button
                                        key={tab}
                                        type="button"
                                        onClick={() => setActiveTab(tab)}
                                        style={{
                                            textAlign: 'left',
                                            padding: 'var(--spacing-md)',
                                            background: activeTab === tab ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
                                            border: '1px solid',
                                            borderColor: activeTab === tab ? 'var(--accent-cyan)' : 'transparent',
                                            color: activeTab === tab ? 'var(--text-bright)' : 'var(--text-dim)',
                                            borderRadius: '2px',
                                            fontWeight: 600,
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.8rem',
                                            textTransform: 'uppercase',
                                            transition: 'all 0.2s ease',
                                            boxShadow: activeTab === tab ? 'inset 10px 0 15px -10px rgba(6, 182, 212, 0.5)' : 'none'
                                        }}
                                    >
                                        &gt; {tab === 'bio' && 'Hydro Biodegrad.'}
                                        {tab === 'sour' && 'Reservoir Sourcing'}
                                        {tab === 'corr' && 'Microbial Corr.'}
                                        {tab === 'treat' && 'Produced Water'}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="card" style={{ flex: 1, position: 'relative' }}>
                            {/* Decorative framing element for the parameter configuration panel */}
                            <div style={{ position: 'absolute', top: '-1px', left: '-1px', width: '20px', height: '2px', backgroundColor: 'var(--accent-cyan)' }} />
                            <div style={{ position: 'absolute', top: '-1px', left: '-1px', width: '2px', height: '20px', backgroundColor: 'var(--accent-cyan)' }} />

                            {activeTab === 'bio' && (
                                <div className="flex-col gap-md">
                                    <h3 style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', borderBottom: '1px dashed rgba(6, 182, 212, 0.3)', paddingBottom: 'var(--spacing-xs)' }}>/// MODULE: HYDROCARBON BIODEGRADATION</h3>
                                    <ParameterInput name="hydrocarbonBiodegradation.oilConcentration" label="Oil Concentration" unit="mg/L" min={0} max={1000} tooltip="Initial concentration of hydrocarbons" />
                                    <ParameterInput name="hydrocarbonBiodegradation.nitrateLevel" label="Nitrate Level" unit="mg/L" min={0} max={100} tooltip="Bio-stimulant level" />
                                    <ParameterInput name="hydrocarbonBiodegradation.sulfateLevel" label="Sulfate Level" unit="mg/L" min={0} max={500} />
                                    <ParameterInput name="hydrocarbonBiodegradation.temperature" label="Reservoir Temp" unit="°C" min={0} max={120} />
                                </div>
                            )}

                            {activeTab === 'sour' && (
                                <div className="flex-col gap-md">
                                    <h3 style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', borderBottom: '1px dashed rgba(6, 182, 212, 0.3)', paddingBottom: 'var(--spacing-xs)' }}>/// MODULE: RESERVOIR SOURING (H₂S)</h3>
                                    <ParameterInput name="reservoirSouring.sulfateConcentration" label="Sulfate Conc." unit="mg/L" min={0} max={1000} />
                                    <ParameterInput name="reservoirSouring.srBActivity" label="SRB Activity" unit="index" min={0} max={10} step={0.1} />
                                    <ParameterInput name="reservoirSouring.initialH2S" label="Initial H₂S" unit="ppm" min={0} max={500} />
                                </div>
                            )}

                            {activeTab === 'corr' && (
                                <div className="flex-col gap-md">
                                    <h3 style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', borderBottom: '1px dashed rgba(6, 182, 212, 0.3)', paddingBottom: 'var(--spacing-xs)' }}>/// MODULE: MICROBIAL CORROSION</h3>
                                    <ParameterInput name="microbialCorrosion.phLevel" label="pH Level" min={1} max={14} step={0.1} />
                                    <ParameterInput name="microbialCorrosion.flowVelocity" label="Flow Velocity" unit="m/s" min={0} max={10} step={0.1} />
                                    <ParameterInput name="microbialCorrosion.microbialCount" label="Microb. Count" unit="cells/mL" min={0} max={1000000} step={1000} />
                                </div>
                            )}

                            {activeTab === 'treat' && (
                                <div className="flex-col gap-md">
                                    <h3 style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', borderBottom: '1px dashed rgba(6, 182, 212, 0.3)', paddingBottom: 'var(--spacing-xs)' }}>/// MODULE: PRODUCED WATER TREATMENT</h3>
                                    <ParameterInput name="waterTreatment.biocideConcentration" label="Biocide Dos." unit="ppm" min={0} max={1000} />
                                    <ParameterInput name="waterTreatment.contactTime" label="Contact Time" unit="hours" min={0} max={24} step={0.5} />
                                    <ParameterInput name="waterTreatment.efficiency" label="Target Eff." unit="%" min={0} max={100} />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end gap-md">
                        <button type="button" onClick={() => navigate('/')} style={{
                            background: 'transparent',
                            border: '1px solid rgba(6, 182, 212, 0.3)',
                            color: 'var(--accent-cyan)',
                            padding: 'var(--spacing-sm) var(--spacing-xl)',
                            fontFamily: 'var(--font-mono)',
                            borderRadius: '2px',
                            transition: 'all 0.2s ease'
                        }}
                            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.1)'; }}
                            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                        >ABORT</button>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                backgroundColor: 'rgba(217, 70, 239, 0.1)',
                                color: 'var(--text-bright)',
                                padding: 'var(--spacing-sm) var(--spacing-xl)',
                                border: '1px solid var(--accent-pink)',
                                borderRadius: '2px',
                                fontFamily: 'var(--font-mono)',
                                fontWeight: 700,
                                opacity: loading ? 0.7 : 1,
                                boxShadow: '0 0 15px rgba(217, 70, 239, 0.4) inset, 0 0 10px rgba(217, 70, 239, 0.4)',
                                textShadow: '0 0 5px rgba(255, 255, 255, 0.8)',
                                transition: 'all 0.3s ease',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                            onMouseOver={(e) => {
                                if (!loading) {
                                    e.currentTarget.style.backgroundColor = 'var(--accent-pink)';
                                    e.currentTarget.style.color = '#fff';
                                    e.currentTarget.style.boxShadow = '0 0 25px rgba(217, 70, 239, 0.8)';
                                }
                            }}
                            onMouseOut={(e) => {
                                if (!loading) {
                                    e.currentTarget.style.backgroundColor = 'rgba(217, 70, 239, 0.1)';
                                    e.currentTarget.style.color = 'var(--text-bright)';
                                    e.currentTarget.style.boxShadow = '0 0 15px rgba(217, 70, 239, 0.4) inset, 0 0 10px rgba(217, 70, 239, 0.4)';
                                }
                            }}
                        >
                            {loading ? '[ EXECUTING ENGINE... ]' : '[ RUN SIMULATION ENGINE ]'}
                        </button>
                    </div>
                </form>
            </FormProvider>
        </div>
    );
};

export default NewSimulation;
