import { EquipmentService } from './equipment.service.js';
import { CreateEquipmentDto } from '../dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from '../dto/update-euipment.dto.js';
export declare class EquipmentController {
    private readonly equipmentService;
    constructor(equipmentService: EquipmentService);
    findAll(type?: 'camera' | 'laptop' | 'sensor' | 'projector', status?: 'available' | 'borrowed' | 'repair', page?: string, limit?: string): {
        data: import("./equipment.data.js").Equipment[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): import("./equipment.data.js").Equipment[];
    findOne(id: number): import("./equipment.data.js").Equipment;
    create(dto: CreateEquipmentDto): import("./equipment.data.js").Equipment;
    update(id: number, dto: UpdateEquipmentDto): import("./equipment.data.js").Equipment;
    remove(id: number): void;
}
