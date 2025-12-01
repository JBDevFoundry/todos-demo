import { Input } from "../atoms/Input";
import { Label } from "../atoms/Label";

interface DatePickerProps {
    id: string,
    label: string,
    value: string,
    onChange: (value: string) => void;
    required?: boolean;
}

export function DatePicker({id, label, value, onChange, required}: DatePickerProps) {
    return (
        <div className="date-picker">
            <Label htmlFor={id} required={required}>
                {label}
            </Label>
            <Input
                id={id}
                type="datetime-local"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}