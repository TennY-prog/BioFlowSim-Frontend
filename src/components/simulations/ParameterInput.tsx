import React from 'react';
import { useFormContext } from 'react-hook-form';

interface Props {
    name: string;
    label: string;
    min: number;
    max: number;
    step?: number;
    unit?: string;
    tooltip?: string;
}

const ParameterInput: React.FC<Props> = ({ name, label, min, max, step = 1, unit, tooltip }) => {
    const { register, watch, formState: { errors } } = useFormContext();
    const value = watch(name);

    // Get property safely for nested errors
    const getError = (name: string) => {
        return name.split('.').reduce((obj, key) => obj?.[key], errors as any);
    };

    const error = getError(name);

    return (
        <div className="flex-col gap-xs" style={{ marginBottom: 'var(--spacing-md)' }}>
            <div className="flex justify-between items-center">
                <label htmlFor={name} title={tooltip} style={{ cursor: 'help' }}>
                    {label} {unit && <span style={{ color: 'var(--text-muted)' }}>({unit})</span>}
                </label>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--accent-teal)' }}>{value}</span>
            </div>

            <div className="flex gap-md items-center">
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    {...register(name, { valueAsNumber: true })}
                    style={{ flex: 1, padding: 0 }}
                />
                <input
                    type="number"
                    min={min}
                    max={max}
                    step={step}
                    {...register(name, { valueAsNumber: true })}
                    style={{ width: '80px' }}
                />
            </div>
            {error && <span style={{ fontSize: '0.75rem', color: 'var(--status-high)' }}>{error.message}</span>}
        </div>
    );
};

export default ParameterInput;
