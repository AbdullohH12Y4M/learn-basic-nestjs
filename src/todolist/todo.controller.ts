import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { TodoService } from './todo.service';
import type{ Todo } from './todo.interface';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodoService) {}

  @Get()
  findAll(): Todo[] {
    return this.todosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Todo {
    return this.todosService.findOne(Number(id));
  }

  @Post()
  create(@Body() todo: Todo): Todo {
    return this.todosService.create(todo);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<Todo>): Todo {
    return this.todosService.update(Number(id), updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string): void {
    return this.todosService.remove(Number(id));
  }
}
