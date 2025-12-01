import type { ChangeEvent } from "react";
import { Label } from "../atoms/Label";
import { Input } from "../atoms/Input";

interface FormFieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    type?: 'text' | 'email' | 'password' | 'number';
    required?: boolean;
    disabled?: boolean;
}

export function FormField({
    id,
    label,
    value,
    onChange,
    placeholder,
    type = 'text',
    required = false,
    disabled = false
}: FormFieldProps) {
    return (
        <div className='form-field'>
            <Label htmlFor={id} required={required}>
                {label}
            </Label>
            <Input
                id={id}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                type={type}
                disabled={disabled}
            >
            </Input>

        </div>
    )
}