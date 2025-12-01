import type { Todo, TodoDto } from "../types/todo";

export function mapTodoDtoToTodo(dto: TodoDto): Todo {
    return {
      _id: dto.id,
      text: dto.text,
      completed: dto.completed,
      createdAt: dto.createdAt,
      updatedAt: dto.updatedAt,
    };
  }
  
  export function mapTodoToDto(todo: Todo): TodoDto {
    return {
      id: todo._id,
      text: todo.text,
      completed: todo.completed,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt,
    };
  }