import React, { useState } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { Link } from 'react-router-dom';
import RiskBadge from '../components/common/RiskBadge';

const SavedProjects: React.FC = () => {
    const { simulations, loadSimulations } = useSimulation();
    const [searchTerm, setSearchTerm] = useState('');

    const filtered = simulations.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const deleteSimulation = (id: string) => {
        if (window.confirm('WARNING: DATA DELETION IS PERMANENT. PROCEED?')) {
            const updated = simulations.filter(s => s.id !== id);
            localStorage.setItem('simulations', JSON.stringify(updated));
            loadSimulations();
        }
    };

    return (
        <div className="flex-col gap-lg">
            <header style={{ borderBottom: '1px solid rgba(6, 182, 212, 0.2)', paddingBottom: 'var(--spacing-md)' }}>
                <h1 className="title-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>HISTORICAL_DATA_ARCHIVE</h1>
                <p style={{ color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', marginTop: 'var(--spacing-xs)' }}>
                    &gt; Manage and compare past simulation runs stored in the persistent matrix.
                </p>
            </header>

            <div className="card flex items-center gap-md" style={{ padding: 'var(--spacing-sm) var(--spacing-md)' }}>
                <span style={{ fontSize: '1.25rem', color: 'var(--accent-cyan)' }}>⌕</span>
                <input
                    type="text"
                    placeholder="QUERY MATRIX BY PROJECT NAME OR ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ border: 'none', background: 'transparent', flex: 1, padding: 'var(--spacing-sm)', boxShadow: 'none' }}
                />
            </div>

            <section className="card">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                    <div style={{ width: '8px', height: '24px', backgroundColor: 'var(--accent-purple)', marginRight: 'var(--spacing-sm)', boxShadow: '0 0 10px var(--accent-purple)' }}></div>
                    <h3 style={{ margin: 0, color: 'var(--text-bright)', fontFamily: 'var(--font-mono)' }}>/// SIMULATION_DATABASE</h3>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontFamily: 'var(--font-mono)' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--accent-blue)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
                                <th style={{ padding: 'var(--spacing-md)' }}>Project Designation</th>
                                <th style={{ padding: 'var(--spacing-md)' }}>Timestamp</th>
                                <th style={{ padding: 'var(--spacing-md)' }}>Souring</th>
                                <th style={{ padding: 'var(--spacing-md)' }}>Corrosion</th>
                                <th style={{ padding: 'var(--spacing-md)' }}>Environment</th>
                                <th style={{ padding: 'var(--spacing-md)', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(sim => (
                                <tr key={sim.id} style={{
                                    borderBottom: '1px solid rgba(6, 182, 212, 0.1)',
                                    transition: 'background-color 0.2s',
                                }}
                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(6, 182, 212, 0.05)'}
                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                    <td style={{ padding: 'var(--spacing-md)', fontWeight: 700, color: 'var(--text-main)' }}>{sim.name}</td>
                                    <td style={{ padding: 'var(--spacing-md)', fontSize: '0.85rem', color: 'var(--text-dim)' }}>{new Date(sim.timestamp).toLocaleDateString()}</td>
                                    <td style={{ padding: 'var(--spacing-md)' }}><RiskBadge level={sim.risks.souring} /></td>
                                    <td style={{ padding: 'var(--spacing-md)' }}><RiskBadge level={sim.risks.corrosion} /></td>
                                    <td style={{ padding: 'var(--spacing-md)' }}><RiskBadge level={sim.risks.environment} /></td>
                                    <td style={{ padding: 'var(--spacing-md)', textAlign: 'right' }}>
                                        <div className="flex justify-end gap-md">
                                            <Link to={`/results/${sim.id}`} style={{
                                                color: 'var(--accent-cyan)',
                                                fontSize: '0.8rem',
                                                textTransform: 'uppercase',
                                                borderBottom: '1px dashed var(--accent-cyan)'
                                            }}>Load_Report</Link>

                                            <button
                                                onClick={() => deleteSimulation(sim.id)}
                                                style={{
                                                    background: 'transparent',
                                                    border: 'none',
                                                    color: 'var(--status-high)',
                                                    padding: 0,
                                                    fontSize: '0.8rem',
                                                    textTransform: 'uppercase',
                                                    textShadow: '0 0 5px rgba(239, 68, 68, 0.5)'
                                                }}
                                            >
                                                [PURGE]
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={6} style={{ padding: 'var(--spacing-xl)', textAlign: 'center', color: 'var(--status-high)', opacity: 0.8, letterSpacing: '0.1em' }}>
                                        [ ERR: NO RECORDS MATCH REQUIRED PARAMETERS ]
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

export default SavedProjects;
