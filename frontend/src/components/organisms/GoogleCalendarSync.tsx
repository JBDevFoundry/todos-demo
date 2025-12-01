import { useState } from "react";
import { createCalendarEvent, deleteCalendarEvent } from "../../api/googleCalendar";
import { Button } from "../atoms/Button";
import type { Todo } from "../../types/todo";

interface GoogleCalendarSyncProps {
    accessToken: string | null;
    todo: Todo;
    onSyncChange?: () => void;
}

export function GoogleCalendarSync({ accessToken, todo, onSyncChange }: GoogleCalendarSyncProps) {
    const [isSyncing, setIsSyncing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSync = async () => {
        setIsSyncing(true);
        setError(null);
        try {
            if (todo.googleCalendarEventId) {
                await deleteCalendarEvent(accessToken, todo._id);
            } else {
                if (!todo.dueDate) {
                    setError('Todo must have a due date to create calendar event');
                    return;
                }
                await createCalendarEvent(accessToken, todo._id);
            }
            onSyncChange?.();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Sync failed');
        } finally {
            setIsSyncing(false);
        }
    };

    // Only show calendar sync if todo has a due date or already has a calendar event
    if (!todo.dueDate && !todo.googleCalendarEventId) {
        return null;
    }

    return (
        <div className="google-calendar-sync">
            <Button
                onClick={handleSync}
                disabled={isSyncing}
                variant={todo.googleCalendarEventId ? 'secondary' : 'primary'}
            >
                {isSyncing
                    ? 'Syncing...'
                    : todo.googleCalendarEventId
                        ? '✓ Synced with Calendar'
                        : 'Sync with Google Calendar'
                }
            </Button>
            {error && <p className="error-text">{error}</p>}
        </div>
    );
}

