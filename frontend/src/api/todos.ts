import type { Todo } from "../types/todo";

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api/todos';

export async function parseOrThrow(response: Response) {
    if (response.ok) {
        // Handle 204 No Content (some DELETE endpoints return this)
        if (response.status === 204) {
            return undefined;
        }
        // Try to parse JSON, but handle empty responses
        const text = await response.text();
        return text ? JSON.parse(text) : undefined;
    }

    // Error case
    const body = await response.json().catch(() => ({}));
    const message = body?.error ?? response.statusText ?? 'Todo API Error';
    throw new Error(message);
}

export async function fetchTodos(): Promise<Todo[]> {
    const response = await fetch(API_URL);
    return (await parseOrThrow(response)) as Todo[];
}

export async function createTodo(text: string, dueDate?: string): Promise<Todo> {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, dueDate: dueDate || undefined })
    });
    return (await parseOrThrow(response)) as Todo;
}

export async function toggleTodo(id: string): Promise<Todo> {
    // Encode the ID in case it has special characters
    const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
        method: 'PUT'
    });
    return (await parseOrThrow(response)) as Todo;
}

export async function deleteTodo(id: string): Promise<void> {
    // Encode the ID and return void since backend returns { message: '...' }
    const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
        method: 'DELETE'
    });
    await parseOrThrow(response);
    // Don't try to return a Todo - backend returns { message: '...' }
}