import "../../styles/components/label.css";

interface LabelProps {
    htmlFor?: string;
    children: React.ReactNode;
    required?: boolean;
    className?: string;
}

export function Label({
    htmlFor,
    children,
    required = false,
    className = ''
}: LabelProps) {
    return (
        <label
            htmlFor={htmlFor}
            className={`label ${className}`.trim()}
        >
            {children}
            {required && <span className="label-required"> *</span>}
        </label>
    )
}