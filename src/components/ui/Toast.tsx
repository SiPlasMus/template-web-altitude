import React from 'react';

interface ToastProps { message?: string; type?: 'info' | 'success' | 'error' }

const Toast: React.FC<ToastProps> = ({ message, type = 'info' }) => {
    if (!message) return null;
    return <div className={`toast toast--${type}`}>{message}</div>;
};

export default Toast;