import { useState, type FormEvent } from "react";
import { FormField } from "../molecules/FormField";
import { Button } from "../atoms/Button";
import { ErrorMessage } from "../atoms/ErrorMessage";
import { DatePicker } from "../molecules/DatePicker";

interface TodoFormProps {
    onAddTodo: (text: string, dueDate?: string) => void;
    isLoading?: boolean;
}

export function TodoForm({ onAddTodo, isLoading = false }: TodoFormProps) {
    const [text, setText] = useState('');
    const [validationError, setValidationError] = useState<string | null>(null);
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setValidationError(null);
        
        const trimmedText = text.trim();
        if (!trimmedText) {
            setValidationError('Todo text cannot be empty');
            return;
        }

        if (trimmedText.length < 3) {
            setValidationError('Todo text must be at least 3 characters');
            return;
        }

        onAddTodo(trimmedText, dueDate || undefined);
        setText('');
        setDueDate('');
        setValidationError(null);
    };

    return (
        <form onSubmit={handleSubmit} className="todo-form">
            <FormField
                id="todo-input"
                label="New Todo"
                value={text}
                onChange={(e) => {
                    setText(e.target.value);
                    setValidationError(null);
                }}
                placeholder="What needs to be done?"
                required
                disabled={isLoading}
            />
            <DatePicker
                id="todo-due-date"
                label="Due Date (optional)"
                value={dueDate}
                onChange={setDueDate}
            />
            {validationError && (
                <ErrorMessage message={validationError} />
            )}
            <Button 
                type="submit" 
                variant="primary"
                disabled={isLoading}
            >
                {isLoading ? 'Adding...' : 'Add Todo'}
            </Button>
        </form>
    )
}