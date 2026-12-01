import { Injectable, NotFoundException } from '@nestjs/common';
import { Equipment, equipments, EquipmentStatus, EquipmentType } from './equipment.data.js';

@Injectable()
export class EquipmentService {
    private items: Equipment[] = [...equipments];
    private nextId = 11;

    findAll(type: EquipmentType | undefined, status: EquipmentStatus | undefined, page: number, limit: number) {

        const filtered = this.items.filter((e) => {
            const typeMatch = type ? e.type === type : true;
            const statusMatch = status ? e.status === status : true;
            return typeMatch && statusMatch;
        });

        const start = (page - 1) * limit;

        return {
            data: filtered.slice(start, start + limit),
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
        return this.items.filter((e) =>
            e.name.toLowerCase().includes(k)
        );
    }

    findOne(id: number): Equipment {
        const equipment = this.items.find((e) => e.id === id);
        if (!equipment) {
            throw new NotFoundException(`Equipment with id ${id} not found`);
        }
        return equipment;
    }

    create(input: Omit<Equipment, 'id'>): Equipment {
        const equipment: Equipment = {
            id: this.nextId++,
            ...input
        };
        this.items.push(equipment);
        return equipment;
    }

    update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment {
        const equipment = this.findOne(id);
        Object.assign(equipment, changes);
        return equipment;
    }

    remove(id: number): void {
        const equipment = this.findOne(id);
        this.items.splice(this.items.indexOf(equipment), 1);
    }
}