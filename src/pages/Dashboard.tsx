import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import MetricCard from '../components/common/MetricCard';
import RiskBadge from '../components/common/RiskBadge';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
    const { simulations, loading } = useSimulation();

    if (loading && simulations.length === 0) return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
            [ SYSTEM INITIALIZING ]...
        </div>
    );

    return (
        <div className="flex-col gap-lg">
            <header className="flex justify-between items-center" style={{ borderBottom: '1px solid rgba(6, 182, 212, 0.2)', paddingBottom: 'var(--spacing-md)' }}>
                <div>
                    <h1 className="title-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>Operations Dashboard</h1>
                    <p style={{ color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', marginTop: 'var(--spacing-xs)' }}>
                        &gt; Overview of biochemical risks and simulation status.
                    </p>
                </div>
                <Link to="/new-simulation">
                    <button style={{
                        backgroundColor: 'rgba(6, 182, 212, 0.1)',
                        color: 'var(--accent-cyan)',
                        padding: 'var(--spacing-sm) var(--spacing-xl)',
                        border: '1px solid var(--accent-cyan)',
                        borderRadius: '2px',
                        boxShadow: '0 0 10px rgba(6, 182, 212, 0.3) inset, 0 0 5px rgba(6, 182, 212, 0.4)',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--accent-cyan)';
                            e.currentTarget.style.color = 'var(--primary-bg)';
                            e.currentTarget.style.boxShadow = '0 0 20px rgba(6, 182, 212, 0.8)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.1)';
                            e.currentTarget.style.color = 'var(--accent-cyan)';
                            e.currentTarget.style.boxShadow = '0 0 10px rgba(6, 182, 212, 0.3) inset, 0 0 5px rgba(6, 182, 212, 0.4)';
                        }}
                    >
                        [+ INIT SIMULATION]
                    </button>
                </Link>
            </header>

            <div className="grid grid-cols-4">
                <MetricCard label="Total Projects" value={simulations.length} />
                <MetricCard label="High Risks Detected" value={simulations.filter(s => Object.values(s.risks).includes('high')).length} trend={{ value: 12, isUpward: true }} />
                <MetricCard label="Avg. Degradation" value="45.2" unit="mg/L/h" trend={{ value: 3.5, isUpward: false }} />
                <MetricCard label="Compliance Rate" value="94.8" unit="%" trend={{ value: 0.8, isUpward: true }} />
            </div>

            <section className="card">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                    <div style={{ width: '8px', height: '24px', backgroundColor: 'var(--accent-teal)', marginRight: 'var(--spacing-sm)' }}></div>
                    <h3 style={{ margin: 0, color: 'var(--text-bright)' }}>Recent Simulations</h3>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        textAlign: 'left',
                        fontFamily: 'var(--font-mono)'
                    }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--accent-blue)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
                                <th style={{ padding: 'var(--spacing-md)' }}>Simulation ID/Name</th>
                                <th style={{ padding: 'var(--spacing-md)' }}>Timestamp</th>
                                <th style={{ padding: 'var(--spacing-md)' }}>Souring Risk</th>
                                <th style={{ padding: 'var(--spacing-md)' }}>Corrosion Risk</th>
                                <th style={{ padding: 'var(--spacing-md)' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {simulations.slice(0, 5).map(sim => (
                                <tr key={sim.id} style={{
                                    borderBottom: '1px solid rgba(6, 182, 212, 0.1)',
                                    transition: 'background-color 0.2s',
                                }}
                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.05)'}
                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                    <td style={{ padding: 'var(--spacing-md)', fontWeight: 700, color: 'var(--text-main)' }}>{sim.name}</td>
                                    <td style={{ padding: 'var(--spacing-md)', color: 'var(--text-dim)', fontSize: '0.85rem' }}>{new Date(sim.timestamp).toLocaleString()}</td>
                                    <td style={{ padding: 'var(--spacing-md)' }}><RiskBadge level={sim.risks.souring} /></td>
                                    <td style={{ padding: 'var(--spacing-md)' }}><RiskBadge level={sim.risks.corrosion} /></td>
                                    <td style={{ padding: 'var(--spacing-md)' }}>
                                        <Link to={`/results/${sim.id}`} style={{
                                            fontSize: '0.8rem',
                                            textTransform: 'uppercase',
                                            padding: '4px 8px',
                                            border: '1px solid var(--accent-purple)',
                                            color: 'var(--accent-purple)',
                                            borderRadius: '2px'
                                        }}>
                                            &gt; Analytics
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                            {simulations.length === 0 && (
                                <tr>
                                    <td colSpan={5} style={{ padding: 'var(--spacing-xl)', textAlign: 'center', color: 'var(--text-muted)' }}>
                                        NO SIMULATION DATA FOUND IN MATRIX.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
