import React from 'react';

interface Option<T = string> { value: T; label: string }

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    options: Option<any>[];
}

const Select: React.FC<SelectProps> = ({ label, options, ...rest }) => {
    return (
        <div className="form-field">
            {label && <label className="form-label">{label}</label>}
            <select className="select" {...rest}>
                {options.map((o) => (
                    <option key={String(o.value)} value={o.value}>{o.label}</option>
                ))}
            </select>
        </div>
    );
};

export default Select;