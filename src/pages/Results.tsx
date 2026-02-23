import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSimulation } from '../context/SimulationContext';
import type { SimulationResult } from '../types/simulation';
import ResultChart from '../components/simulations/ResultChart';
import MetricCard from '../components/common/MetricCard';
import RiskBadge from '../components/common/RiskBadge';

const Results: React.FC = () => {
    const { simulationId } = useParams();
    const { simulations } = useSimulation();
    const [data, setData] = useState<SimulationResult | null>(null);

    useEffect(() => {
        const found = simulations.find(s => s.id === simulationId);
        if (found) setData(found);
    }, [simulationId, simulations]);

    if (!data) return (
        <div className="flex-col items-center justify-center gap-md" style={{ height: '60vh', fontFamily: 'var(--font-mono)' }}>
            <h2 style={{ color: 'var(--status-high)', textShadow: '0 0 10px rgba(239, 68, 68, 0.5)' }}>[ ERR: DATASET COMPROMISED OR NOT FOUND ]</h2>
            <Link to="/" style={{ color: 'var(--accent-cyan)', textDecoration: 'underline' }}>&gt; INITIATE RETURN SEQUENCE_</Link>
        </div>
    );

    return (
        <div className="flex-col gap-lg">
            <header className="flex justify-between items-center" style={{ borderBottom: '1px solid rgba(6, 182, 212, 0.2)', paddingBottom: 'var(--spacing-md)' }}>
                <div>
                    <div className="flex items-center gap-md">
                        <h1 className="title-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>{data.name}</h1>
                        <span style={{ color: 'var(--accent-teal)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)', padding: '2px 8px', background: 'rgba(20, 184, 166, 0.1)', borderRadius: '2px', border: '1px solid var(--accent-teal)' }}>ID_{data.id}</span>
                    </div>
                    <p style={{ color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', marginTop: 'var(--spacing-xs)' }}>
                        &gt; ANALYSIS REPORT GENERATED: {new Date(data.timestamp).toLocaleString()}
                    </p>
                </div>
                <div className="flex gap-md">
                    <button style={{
                        background: 'transparent',
                        border: '1px solid rgba(6, 182, 212, 0.3)',
                        padding: 'var(--spacing-sm) var(--spacing-md)',
                        color: 'var(--accent-cyan)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        transition: 'all 0.2s',
                    }}
                        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.1)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}>[ EXPORT PDF ]</button>
                    <button style={{
                        background: 'transparent',
                        border: '1px solid rgba(6, 182, 212, 0.3)',
                        padding: 'var(--spacing-sm) var(--spacing-md)',
                        color: 'var(--accent-cyan)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        transition: 'all 0.2s',
                    }}
                        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.1)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}>[ EXPORT CSV ]</button>
                </div>
            </header>

            <section className="grid grid-cols-4">
                <MetricCard label="Peak H₂S" value={data.kpis.peakH2S.toFixed(2)} unit="ppm" />
                <MetricCard label="Corrosion Index" value={data.kpis.corrosionRiskIndex.toFixed(2)} />
                <MetricCard label="Oil Degradation" value={data.kpis.totalOilDegraded} unit="mg/L" />
                <div className="card flex-col gap-sm" style={{ borderTop: '2px solid var(--accent-pink)' }}>
                    <span style={{ color: 'var(--accent-pink)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>/// RISK VECTOR SUMMARY</span>
                    <div className="flex-col gap-xs">
                        <div className="flex justify-between items-center" style={{ borderBottom: '1px dashed rgba(255, 255, 255, 0.1)', paddingBottom: '4px' }}>
                            <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>&gt; SOURING</span>
                            <RiskBadge level={data.risks.souring} />
                        </div>
                        <div className="flex justify-between items-center" style={{ borderBottom: '1px dashed rgba(255, 255, 255, 0.1)', paddingBottom: '4px' }}>
                            <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>&gt; CORROSION</span>
                            <RiskBadge level={data.risks.corrosion} />
                        </div>
                        <div className="flex justify-between items-center">
                            <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>&gt; ENVIRONMENT</span>
                            <RiskBadge level={data.risks.environment} />
                        </div>
                    </div>
                </div>
            </section>

            <div className="grid grid-cols-2">
                <ResultChart
                    data={data.data.h2sConcentration}
                    title="H₂S Concentration Over Time (Souring Risk)"
                    color="var(--status-high)"
                />
                <ResultChart
                    data={data.data.degradationRate}
                    title="Hydrocarbon Degradation Efficiency"
                    color="var(--accent-cyan)"
                />
                <ResultChart
                    data={data.data.corrosionRate}
                    title="Metal Loss Rate (MIC Analysis)"
                    color="var(--status-medium)"
                />
                <ResultChart
                    data={data.data.treatmentEfficiency}
                    title="Water Treatment Compliance Index"
                    color="var(--accent-purple)"
                />
            </div>

            <section className="card">
                <h3 style={{ borderBottom: '1px solid rgba(6, 182, 212, 0.2)', paddingBottom: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)', color: 'var(--text-bright)' }}>[ SIMULATION PARAMETERS APPLIED ]</h3>
                <div className="grid grid-cols-4" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                    <div>
                        <h4 style={{ color: 'var(--accent-cyan)', marginBottom: 'var(--spacing-sm)', borderBottom: '1px dashed var(--accent-cyan)', paddingBottom: '4px' }}>/// BIODEGRADATION</h4>
                        <p style={{ margin: '4px 0' }}><span style={{ color: 'var(--text-muted)' }}>OIL_CONC:</span> {data.parameters.hydrocarbonBiodegradation.oilConcentration} mg/L</p>
                        <p style={{ margin: '4px 0' }}><span style={{ color: 'var(--text-muted)' }}>TEMP:</span> {data.parameters.hydrocarbonBiodegradation.temperature} °C</p>
                    </div>
                    <div>
                        <h4 style={{ color: 'var(--accent-cyan)', marginBottom: 'var(--spacing-sm)', borderBottom: '1px dashed var(--accent-cyan)', paddingBottom: '4px' }}>/// SOURING</h4>
                        <p style={{ margin: '4px 0' }}><span style={{ color: 'var(--text-muted)' }}>SULFATE:</span> {data.parameters.reservoirSouring.sulfateConcentration} mg/L</p>
                        <p style={{ margin: '4px 0' }}><span style={{ color: 'var(--text-muted)' }}>SRB_ACT:</span> {data.parameters.reservoirSouring.srBActivity}</p>
                    </div>
                    <div>
                        <h4 style={{ color: 'var(--accent-cyan)', marginBottom: 'var(--spacing-sm)', borderBottom: '1px dashed var(--accent-cyan)', paddingBottom: '4px' }}>/// CORROSION</h4>
                        <p style={{ margin: '4px 0' }}><span style={{ color: 'var(--text-muted)' }}>PH_LVL:</span> {data.parameters.microbialCorrosion.phLevel}</p>
                        <p style={{ margin: '4px 0' }}><span style={{ color: 'var(--text-muted)' }}>VELOCITY:</span> {data.parameters.microbialCorrosion.flowVelocity} m/s</p>
                    </div>
                    <div>
                        <h4 style={{ color: 'var(--accent-cyan)', marginBottom: 'var(--spacing-sm)', borderBottom: '1px dashed var(--accent-cyan)', paddingBottom: '4px' }}>/// TREATMENT</h4>
                        <p style={{ margin: '4px 0' }}><span style={{ color: 'var(--text-muted)' }}>BIOCIDE:</span> {data.parameters.waterTreatment.biocideConcentration} ppm</p>
                        <p style={{ margin: '4px 0' }}><span style={{ color: 'var(--text-muted)' }}>EFFICIENCY:</span> {data.parameters.waterTreatment.efficiency}%</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Results;
