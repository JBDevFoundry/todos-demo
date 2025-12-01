export interface Todo {
    _id: string;
    text: string;
    completed: boolean;
    createdAt?: string;
    updatedAt?: string;

    googleTaskId?: string;
    googleCalendarEventId?: string;
    dueDate?: string;
}

export interface TodoDto {
    id: string;
    text: string;
    completed: boolean;
    createdAt?: string;
    updatedAt?: string;

    googleTaskId?: string;
    googleCalendarEventId?: string;
    dueDate?: string;
}