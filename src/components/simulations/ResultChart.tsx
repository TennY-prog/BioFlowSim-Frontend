import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { TimeSeriesPoint } from '../../types/simulation';

interface Props {
    data: TimeSeriesPoint[];
    title: string;
    color: string;
    dataKey?: string;
}

const ResultChart: React.FC<Props> = ({ data, title, color, dataKey = 'value' }) => {
    return (
        <div className="card" style={{ height: '400px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, padding: 'var(--spacing-sm)', opacity: 0.5 }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                </svg>
            </div>

            <h3 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.1rem', color: 'var(--text-bright)' }}>
                [ <span style={{ color: 'var(--accent-cyan)' }}>DATASET</span> ] {title}
            </h3>

            <div style={{ flex: 1, width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <defs>
                            <filter id={`glow-${title.replace(/\s+/g, '-')}`} x="-20%" y="-20%" width="140%" height="140%">
                                <feGaussianBlur stdDeviation="3" result="blur" />
                                <feComposite in="SourceGraphic" in2="blur" operator="over" />
                            </filter>
                        </defs>
                        <CartesianGrid strokeDasharray="2 4" stroke="rgba(6, 182, 212, 0.15)" vertical={true} horizontal={true} />
                        <XAxis
                            dataKey="time"
                            stroke="var(--text-dim)"
                            fontSize={11}
                            fontFamily="var(--font-mono)"
                            tickFormatter={(v) => `${v}h`}
                            tick={{ fill: 'var(--accent-blue)' }}
                        />
                        <YAxis
                            stroke="var(--text-dim)"
                            fontSize={11}
                            fontFamily="var(--font-mono)"
                            tickFormatter={(v) => v.toFixed(1)}
                            tick={{ fill: 'var(--accent-blue)' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(3, 7, 18, 0.95)',
                                borderColor: 'var(--accent-cyan)',
                                color: 'var(--text-bright)',
                                borderRadius: '2px',
                                fontFamily: 'var(--font-mono)',
                                boxShadow: '0 0 15px rgba(6, 182, 212, 0.3)',
                                fontSize: '0.9rem'
                            }}
                            itemStyle={{ color: 'var(--accent-pink)', fontWeight: 'bold' }}
                            labelStyle={{ color: 'var(--text-muted)' }}
                        />
                        <Legend verticalAlign="top" height={36} wrapperStyle={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }} />
                        <Line
                            type="monotone"
                            dataKey={dataKey}
                            name={title.toUpperCase()}
                            stroke={color}
                            strokeWidth={2}
                            dot={{ fill: 'var(--primary-bg)', stroke: color, strokeWidth: 2, r: 3 }}
                            activeDot={{ r: 6, fill: color, stroke: 'var(--text-bright)', strokeWidth: 2 }}
                            filter={`url(#glow-${title.replace(/\s+/g, '-')})`}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ResultChart;
