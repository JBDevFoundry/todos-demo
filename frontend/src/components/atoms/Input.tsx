import type { ChangeEvent } from "react";
import "../../styles/components/input.css";

interface InputProps {
    id: string
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    type?: 'text' |'email' | 'password' | 'number' | 'datetime-local';
    disabled?: boolean;
    className?: string;
}

export function Input({
    id,
    value,
    onChange,
    placeholder = '',
    type ='text',
    disabled = false,
    className = ''
}: InputProps) {
    return (
        <input
            id={id}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            className={`input ${className}`.trim()}
        />
    );
}