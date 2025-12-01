import type { ChangeEvent } from "react"
import '../../styles/components/checkbox.css';

interface CheckboxProps {
    checked: boolean;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    label?: string;
    disabled?: boolean;
    className?: string;
}

export function Checkbox({
    checked,
    onChange,
    label,
    disabled = false,
    className = ''
}: CheckboxProps) {
    return (
        <label className={`checkbox-wrapper ${className}`.trim()}>
            <input
                type='checkbox'
                checked={checked}
                onChange={onChange}
                disabled={disabled}
                className="checkbox-input"
            />
            {label && <span className="checkbox-label">{label}</span>}
        </label>
    )
}