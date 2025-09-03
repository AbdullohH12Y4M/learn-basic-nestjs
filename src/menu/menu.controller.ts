import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { MenuService } from './menu.service';

@Controller('menu')
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  // GET /menu
  @Get()
  findAll() {
    return this.menuService.findAll();
  }

  // GET /menu/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.menuService.findOne(Number(id));
  }

  // POST /menu
  @Post()
  create(@Body() body: { name: string; price: number }) {
    return this.menuService.create(body);
  }

  // PUT /menu/:id
  @Put(':id')
  update(@Param('id') id: string, @Body() body: { name?: string; price?: number }) {
    return this.menuService.update(Number(id), body);
  }

  // DELETE /menu/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.menuService.remove(Number(id));
  }
}
