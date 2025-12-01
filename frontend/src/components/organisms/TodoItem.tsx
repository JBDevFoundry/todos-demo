import type { ChangeEvent } from "react";
import { TodoCheckbox } from "../molecules/TodoCheckbox";
import { Button } from "../atoms/Button";
import type { Todo } from "../../types/todo";
import { GoogleTasksSync } from "./GoogleTasksSync";
import { GoogleCalendarSync } from "./GoogleCalendarSync";

interface TodoItemProps {
    accessToken: string | null;
    todo: Todo;
    onToggle: (_id: string) => void;
    onDelete: (_id: string) => void;
    onSyncChange?: () => void;
    isToggling?: boolean;
    isDeleting?: boolean;
}

export function TodoItem({ 
    accessToken,
    todo, 
    onToggle, 
    onDelete,
    onSyncChange,
    isToggling = false,
    isDeleting = false
}: TodoItemProps) {
    const handleToggle = (e: ChangeEvent<HTMLInputElement>) => {
        void e; // Event parameter required by onChange type, but not used
        if (!isToggling && !isDeleting) {
            onToggle(todo._id);
        }
    };

    const handleDelete = () => {
        if (!isToggling && !isDeleting) {
            onDelete(todo._id);
        }
    };

    
    const isDisabled = isToggling || isDeleting;
    
    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isDisabled ? 'loading' : ''}`}>
            <TodoCheckbox
                checked={todo.completed}
                onChange={handleToggle}
                label={todo.text}
                disabled={isDisabled}
            />
            <Button
                variant="danger"
                onClick={handleDelete}
                type="button"
                disabled={isDisabled}
            >
                {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
            <GoogleTasksSync 
                accessToken={accessToken} 
                todo={todo} 
                onSyncChange={onSyncChange}/>
            <GoogleCalendarSync 
                accessToken={accessToken} 
                todo={todo} 
                onSyncChange={onSyncChange}/>
        </div>
    )
}