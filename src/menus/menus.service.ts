import { Injectable, NotFoundException } from '@nestjs/common';
import { Menu, menus, MenuCategory } from './menus.data.js';

 @Injectable()
 export class MenusService {
        private items: Menu[] = [...menus];
        private nextId = 11;

        findAll(category: MenuCategory | undefined, page: number, limit: number) {
            
            const filtered = category
                ? this.items.filter((m) => m.category === category)
                : this.items;

            const startIndex = (page - 1) * limit;
            return {
                data: filtered.slice(startIndex, startIndex + limit),
                meta: {
                    page,
                    limit,
                    total: filtered.length,
                    totalPages: Math.ceil(filtered.length / limit),
                },
            };
        }
        
        search(keyword: string) {
            const k = keyword.toLowerCase();
            return this.items.filter((m) => {
                const text = `${m.name} ${m.shop}`.toLowerCase();
                return text.includes(k);
            });
        }

        findOne(id: number): Menu {
            const menu = this.items.find((m) => m.id === id);
            if (!menu) {
                throw new NotFoundException(`Menu with id ${id} not found`);
            }
            return menu;
        }

        create(input: Omit<Menu, 'id'>): Menu {
            const menu: Menu = {
                id: this.nextId++,
                ...input
            };
            this.items.push(menu);
            return menu;
        }   

        update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu {
            const menu = this.findOne(id);
            Object.assign(menu, changes);
            return menu;
        }   

        remove(id: number): void {
            const index = this.items.findIndex((m) => m.id === id);
            if (index !== -1) {
                this.items.splice(index, 1);
            }
        }
    }