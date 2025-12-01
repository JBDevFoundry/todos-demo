import type { ChangeEvent } from "react";
import { Checkbox } from "../atoms/Checkbox";

interface TodoCheckboxProps {
    checked: boolean;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    label: string;
    disabled?: boolean;
}

export function TodoCheckbox({
    checked,
    onChange,
    label,
    disabled = false
}: TodoCheckboxProps) {
    return (
        <Checkbox
            checked={checked}
            onChange={onChange}
            label={label}
            disabled={disabled}
        />
    )
}