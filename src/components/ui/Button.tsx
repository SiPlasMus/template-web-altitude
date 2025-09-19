import React from 'react';
import clsx from 'classnames';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'solid' | 'outline' | 'ghost';
}

const Button: React.FC<ButtonProps> = ({ variant = 'solid', className, ...rest }) => (
    <button className={clsx('btn', `btn--${variant}`, className)} {...rest} />
);

export default Button;