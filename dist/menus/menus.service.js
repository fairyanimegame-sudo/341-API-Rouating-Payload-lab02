var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { menus } from './menus.data.js';
let MenusService = class MenusService {
    items = [...menus];
    nextId = 11;
    findAll(category, page, limit) {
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
    search(keyword) {
        const k = keyword.toLowerCase();
        return this.items.filter((m) => {
            const text = `${m.name} ${m.shop}`.toLowerCase();
            return text.includes(k);
        });
    }
    findOne(id) {
        const menu = this.items.find((m) => m.id === id);
        if (!menu) {
            throw new NotFoundException(`Menu with id ${id} not found`);
        }
        return menu;
    }
    create(input) {
        const menu = {
            id: this.nextId++,
            ...input
        };
        this.items.push(menu);
        return menu;
    }
    update(id, changes) {
        const menu = this.findOne(id);
        Object.assign(menu, changes);
        return menu;
    }
    remove(id) {
        const index = this.items.findIndex((m) => m.id === id);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }
};
MenusService = __decorate([
    Injectable()
], MenusService);
export { MenusService };
//# sourceMappingURL=menus.service.js.map