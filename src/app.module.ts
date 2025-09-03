import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserController } from './user/user.controller';
import { MenuController } from './menu/menu.controller';
import { MenuService } from './menu/menu.service';
import { TodoService } from './todolist/todo.service';
import { TodosController } from './todolist/todo.controller';

@Module({
  imports: [TodosController],
  controllers: [AppController, UserController, MenuController],
  providers: [AppService, MenuService,TodoService],
})
export class AppModule {}


