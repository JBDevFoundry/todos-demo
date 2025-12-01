import '../../styles/components/button.css';
import type { MouseEvent } from 'react';

interface ButtonProps {
    children: React.ReactNode;
    onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
    type?: 'button' | 'submit' | 'reset';
    variant?: 'primary' | 'secondary' | 'danger';
    disabled?: boolean;
}

export function Button({
    children,
    onClick,
    type = 'button',
    variant = 'primary',
    disabled = false
}: ButtonProps) {
    return (
        <button
            onClick={onClick}
            type={type}
            disabled={disabled}
            className={`btn btn-${variant}`}
        >
            {children}
        </button> 
    );
}