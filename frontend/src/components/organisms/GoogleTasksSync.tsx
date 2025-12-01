import { useState } from "react";
import { syncTodoWithTasks, unsyncTodoFromTasks } from "../../api/googleTasks";
import { Button } from "../atoms/Button";
import type { Todo } from "../../types/todo";

interface GoogleTasksSyncProps {
    accessToken: string | null;
    todo: Todo;
    onSyncChange?: () => void;
}

export function GoogleTasksSync({ accessToken, todo, onSyncChange}: GoogleTasksSyncProps) {
    const [isSyncing, setIsSyncing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSync = async () => {
        setIsSyncing(true);
        setError(null);
        try {
            if (todo.googleTaskId) {
                await unsyncTodoFromTasks(accessToken, todo._id);
            } else {
                await syncTodoWithTasks(accessToken, todo._id);
            }
            onSyncChange?.();
        } catch (err) {
            setError(err instanceof Error ? err.message: 'Sync failed');
        } finally {
            setIsSyncing(false);
        }
    }

    return (
        <div className="google-tasks-sync">
            <Button
                onClick={handleSync}
                disabled={isSyncing}
                variant={todo.googleTaskId ? 'secondary' : 'primary'}
            >
                {isSyncing
                    ? 'Syncing...'
                    : todo.googleTaskId
                        ? '✓ Synced with Tasks'
                        : 'Sync with Google Tasks'

                }
            </Button>
            {error && <p className="error-text">{error}</p>}
        </div>
    );
}