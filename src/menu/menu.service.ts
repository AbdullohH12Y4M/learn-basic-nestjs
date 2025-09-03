import { Injectable } from '@nestjs/common';

@Injectable()
export class MenuService {
  private menus = [
    { id: 1, name: 'Nasi Goreng', price: 20000 },
    { id: 2, name: 'Mie Ayam', price: 15000 },
  ];

  findAll() {
    return this.menus;
  }

  findOne(id: number) {
    return this.menus.find(menu => menu.id === id) || { message: 'Menu not found' };
  }

  create(data: { name: string; price: number }) {
    const newMenu = { id: Date.now(), ...data };
    this.menus.push(newMenu);
    return newMenu;
  }

  update(id: number, data: { name?: string; price?: number }) {
    const menu = this.menus.find(m => m.id === id);
    if (!menu) return { message: 'Menu not found' };

    if (data.name) menu.name = data.name;
    if (data.price) menu.price = data.price;

    return menu;
  }

  remove(id: number) {
    const index = this.menus.findIndex(m => m.id === id);
    if (index === -1) return { message: 'Menu not found' };

    const deleted = this.menus.splice(index, 1);
    return { message: 'Menu deleted', deleted };
  }
}
