import React from 'react';

interface Props {
    label: string;
    value: string | number;
    unit?: string;
    trend?: {
        value: number;
        isUpward: boolean;
    };
}

const MetricCard: React.FC<Props> = ({ label, value, unit, trend }) => {
    return (
        <div className="card" style={{ position: 'relative' }}>
            <div className="flex-col" style={{ gap: 'var(--spacing-xs)' }}>
                <span style={{
                    color: 'var(--accent-blue)',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    fontWeight: 600
                }}>{label}</span>
                <div className="flex items-center gap-sm">
                    <span className="data-value" style={{ fontSize: '2rem' }}>{value}</span>
                    {unit && <span style={{ color: 'var(--accent-teal)', fontSize: '0.875rem', fontWeight: 600 }}>{unit}</span>}
                </div>
                {trend && (
                    <div className="flex items-center gap-xs" style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: trend.isUpward ? 'var(--status-high)' : 'var(--status-low)',
                        marginTop: 'var(--spacing-xs)',
                        textShadow: `0 0 5px ${trend.isUpward ? 'var(--status-high)' : 'var(--status-low)'}88`
                    }}>
                        <span>{trend.isUpward ? '▲' : '▼'}</span>
                        <span>{trend.value}% vs last avg</span>
                    </div>
                )}
            </div>
            {/* Sci-fi decorative corner line */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: '30px',
                height: '2px',
                backgroundColor: 'var(--accent-pink)',
                boxShadow: 'var(--glow-pink)'
            }} />
        </div>
    );
};

export default MetricCard;
