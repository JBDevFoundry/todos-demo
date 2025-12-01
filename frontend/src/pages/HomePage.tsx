import '../App.css'
import { useEffect, useState } from 'react';
import { TodoList } from '../components/organisms/TodoList';
import { TodoForm } from '../components/organisms/TodoForm';
import { LoadingSpinner } from '../components/atoms/LoadingSpinner';
import { ErrorMessage } from '../components/atoms/ErrorMessage';
import { GoogleLogin } from '../components/organisms/GoogleLogin';
import { ExportMenu } from '../components/organisms/ExportMenu';
import type { Todo } from '../types/todo';
import { createTodo, deleteTodo, fetchTodos, toggleTodo } from '../api/todos';
import { useAuth } from '../contexts/useAuth';

export function HomePage() {
  const { accessToken } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [operationLoading, setOperationLoading] = useState<string | null>(null);

  const handleAddTodo = async (text: string, dueDate?: string) => {
    setError(null);
    setOperationLoading('add');
    try {
      const newTodo = await createTodo(text, dueDate);
      setTodos((prevTodos) => [...prevTodos, newTodo]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to add todo';
      setError(errorMessage);
    } finally {
      setOperationLoading(null);
    }
  };

  const handleToggle = async(_id: string) => {
    setError(null);
    setOperationLoading(`toggle-${_id}`);
    try {
      const updatedTodo = await toggleTodo(_id);
      setTodos((prevTodos) =>
        prevTodos.map(todo =>
          todo._id === updatedTodo._id ? updatedTodo : todo
        )
      );
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to toggle todo';
      setError(errorMessage);
    } finally {
      setOperationLoading(null);
    }
  };

  const handleDelete = async (_id: string) => {
    setError(null);
    setOperationLoading(`delete-${_id}`);
    try {
      await deleteTodo(_id);
      setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== _id));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete todo';
      setError(errorMessage);
    } finally {
      setOperationLoading(null);
    }
  };

  const handleSyncChange = async () => {
    try {
      const updatedTodos = await fetchTodos();
      setTodos(updatedTodos);
    } catch (error) {
      console.error('Failed to refresh todos after sync:', error);
    }
  };

  useEffect(() => {
    const loadTodos = async () => {
      setLoading(true);
      setError(null);
      try {
        const todos = await fetchTodos();
        setTodos(todos);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to load todos';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    loadTodos();
  }, []);

  return (
    <div className="app">
      <div className="container">
        <h1>My Todo</h1>
        
        <GoogleLogin />
        
        {error && (
          <ErrorMessage 
            message={error} 
            onDismiss={() => setError(null)}
          />
        )}

        <TodoForm 
          onAddTodo={handleAddTodo}
          isLoading={operationLoading === 'add'}
        />

        <ExportMenu accessToken={accessToken} />

        {loading ? (
          <div className="loading-container">
            <LoadingSpinner size="large" />
            <p>Loading todos...</p>
          </div>
        ) : (
          <TodoList
            accessToken={accessToken} 
            todos={todos} 
            onToggle={handleToggle}
            onDelete={handleDelete}
            onSyncChange={handleSyncChange}
            operationLoading={operationLoading}
          />
        )}
      </div>
    </div>
  );
}

