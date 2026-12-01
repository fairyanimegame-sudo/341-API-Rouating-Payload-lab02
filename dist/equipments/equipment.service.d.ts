import { Equipment, EquipmentStatus, EquipmentType } from './equipment.data.js';
export declare class EquipmentService {
    private items;
    private nextId;
    findAll(type: EquipmentType | undefined, status: EquipmentStatus | undefined, page: number, limit: number): {
        data: Equipment[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(keyword: string): Equipment[];
    findOne(id: number): Equipment;
    create(input: Omit<Equipment, 'id'>): Equipment;
    update(id: number, changes: Partial<Omit<Equipment, 'id'>>): Equipment;
    remove(id: number): void;
}
