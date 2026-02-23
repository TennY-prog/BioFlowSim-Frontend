import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
    { path: '/', label: 'DASHBOARD', icon: '◱' },
    { path: '/new-simulation', label: 'NEW SIMULATION', icon: '⚡' },
    { path: '/projects', label: 'SAVED DATA', icon: '≡' },
];

const Sidebar: React.FC = () => {
    return (
        <aside style={{
            width: '260px',
            height: '100vh',
            backgroundColor: 'rgba(3, 7, 18, 0.95)',
            borderRight: '1px solid rgba(6, 182, 212, 0.2)',
            padding: 'var(--spacing-lg)',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed'
        }}>
            <div style={{ marginBottom: 'var(--spacing-xl)', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-10px', left: '-10px', width: '20px', height: '2px', backgroundColor: 'var(--accent-cyan)', boxShadow: 'var(--glow-text)' }} />
                <h2 className="title-gradient" style={{ fontSize: '1.5rem', margin: 0 }}>BIOFLOW_SIM</h2>
                <span style={{ fontSize: '0.65rem', color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em' }}>&gt; ENVIRONMENTAL_RISK_INTEL</span>
            </div>

            <nav className="flex-col gap-sm">
                {navItems.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-md)',
                            padding: 'var(--spacing-md)',
                            borderRadius: '2px',
                            color: isActive ? 'var(--text-bright)' : 'var(--text-dim)',
                            backgroundColor: isActive ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
                            borderLeft: isActive ? '3px solid var(--accent-cyan)' : '3px solid transparent',
                            transition: 'all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)',
                            fontWeight: 600,
                            fontFamily: 'var(--font-display)',
                            letterSpacing: '0.1em',
                            fontSize: '0.85rem',
                            boxShadow: isActive ? 'inset 20px 0 20px -20px rgba(6, 182, 212, 0.5)' : 'none',
                            textShadow: isActive ? '0 0 5px rgba(255, 255, 255, 0.4)' : 'none'
                        })}
                    >
                        <span style={{ color: 'var(--accent-cyan)' }}>{item.icon}</span>
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(6, 182, 212, 0.2)', paddingTop: 'var(--spacing-md)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-teal)', fontFamily: 'var(--font-mono)' }}>
                    <p style={{ margin: '2px 0' }}>VER: 1.2.0.STABLE</p>
                    <p style={{ margin: '2px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        SYS_STATUS: <span style={{ color: 'var(--status-low)', textShadow: '0 0 5px var(--status-low)' }}>ONLINE</span>
                    </p>
                    <div style={{ marginTop: '10px', height: '2px', width: '100%', background: 'linear-gradient(90deg, var(--accent-cyan), transparent)', opacity: 0.5 }}></div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
