import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './todo.interface';

@Injectable()
export class TodoService {
  private todos: Todo[] = [];

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo {
    const todo = this.todos.find((item) => item.id === id.toString());
    if (!todo) throw new NotFoundException(`Todo with id ${id} not found`);
    return todo;
  }

  create(todo: Todo): Todo {
    this.todos.push(todo);
    return todo;
  }

  update(id: number, updateData: Partial<Todo>): Todo {
    const todo = this.findOne(id);
    Object.assign(todo, updateData);
    return todo;
  }

  remove(id: number): void {
    const index = this.todos.findIndex((item) => item.id === id.toString());
    if (index === -1) throw new NotFoundException(`Todo with id ${id} not found`);
    this.todos.splice(index, 1);
  }
}
