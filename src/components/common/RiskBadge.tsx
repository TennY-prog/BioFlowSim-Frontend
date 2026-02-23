import React from 'react';
import type { RiskLevel } from '../../types/simulation';

interface Props {
    level: RiskLevel;
}

const RiskBadge: React.FC<Props> = ({ level }) => {
    const getStyle = () => {
        switch (level) {
            case 'low': return {
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                color: 'var(--status-low)',
                borderColor: 'var(--status-low)',
                boxShadow: '0 0 10px rgba(16, 185, 129, 0.3) inset, 0 0 5px rgba(16, 185, 129, 0.4)'
            };
            case 'medium': return {
                backgroundColor: 'rgba(245, 158, 11, 0.15)',
                color: 'var(--status-medium)',
                borderColor: 'var(--status-medium)',
                boxShadow: '0 0 10px rgba(245, 158, 11, 0.3) inset, 0 0 5px rgba(245, 158, 11, 0.4)'
            };
            case 'high': return {
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                color: 'var(--status-high)',
                borderColor: 'var(--status-high)',
                boxShadow: '0 0 10px rgba(239, 68, 68, 0.3) inset, 0 0 5px rgba(239, 68, 68, 0.4)'
            };
        }
    };

    const style = getStyle();

    return (
        <span style={{
            ...style,
            padding: '4px 10px',
            borderRadius: '2px', // Sharper futuristic corners
            border: '1px solid',
            fontSize: '0.7rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            display: 'inline-block'
        }}>
            [{level}]
        </span>
    );
};

export default RiskBadge;
