import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    hint?: string;
}

const Input: React.FC<InputProps> = ({ label, hint, ...rest }) => {
    return (
        <div className="form-field">
            {label && <label className="form-label">{label}</label>}
            <input className="input" {...rest} />
            {hint && <div className="form-hint">{hint}</div>}
        </div>
    );
};

export default Input;