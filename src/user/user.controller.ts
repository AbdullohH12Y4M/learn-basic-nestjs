import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import type { User } from './user.interface';

@Controller('user')
export class UserController {
  // POST /user
  @Post()
  async create(@Body() user: User) {
    return `This action adds a new user: ${user.name}`;}
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return `This action returns user with id ${id}`;
  }

  // PUT /user/:id
  @Put(':id')
  async update(@Param('id') id: string, @Body() user: User) {
    return `This action updates user ${id} with name ${user.name}`;
  }

  // DELETE /user/:id
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return `This action removes user with id ${id}`;
  }
}
