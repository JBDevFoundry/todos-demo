const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api';

export async function createCalendarEvent(accessToken: string | null, todoId: string): Promise<void> {
    if (!accessToken) {
        throw new Error('Access token is required');
    }

    const response = await fetch(`${API_URL}/google/calendar/event/${todoId}`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
        }
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || 'Failed to create calendar event');
    }
}

export async function deleteCalendarEvent(accessToken: string | null, todoId: string): Promise<void> {
    if (!accessToken) {
        throw new Error('Access token is required');
    }

    const response = await fetch(`${API_URL}/google/calendar/event/${todoId}`, {
        method: 'DELETE',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
        }
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || 'Failed to delete calendar event');
    }
}