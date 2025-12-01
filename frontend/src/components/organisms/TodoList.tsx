import { TodoItem } from "./TodoItem";
import type { Todo } from "../../types/todo";

interface TodoListProps {
    accessToken: string | null;
    todos: Todo[];
    onToggle: (_id: string) => void;
    onDelete: (_id: string) => void;
    onSyncChange?: () => void;
    operationLoading?: string | null;
}

export function TodoList({ 
    accessToken,
    todos, 
    onToggle, 
    onDelete, 
    onSyncChange, 
    operationLoading = null 
}: TodoListProps) {

    const todoResults = todos.map(todo => {
        const isToggling = operationLoading === `toggle-${todo._id}`;
        const isDeleting = operationLoading === `delete-${todo._id}`;
        
        return (
            <TodoItem
                accessToken={accessToken}
                key={todo._id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
                onSyncChange={onSyncChange}
                isToggling={isToggling}
                isDeleting={isDeleting}
            /> 
        )
    });

    if(todos.length == 0) {
        return (
            <div className="todo-list-empty">
                <p>No todos yet. Add one above!</p>
            </div>
        );
    }

    return (
        <div className="todo-list">
            {todoResults}
        </div>
    );
    
}