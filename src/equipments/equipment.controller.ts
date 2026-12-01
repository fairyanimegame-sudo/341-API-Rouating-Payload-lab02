import { EquipmentService } from './equipment.service.js';
import { CreateEquipmentDto } from '../dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from '../dto/update-euipment.dto.js';
import { BadRequestException, Body, Controller, Delete, HttpCode, Param, Get, Post, Query, ParseIntPipe, Patch } from '@nestjs/common';

const MAX_LIMIT = 50;

@Controller({ path: 'equipments', version: '1' })
export class EquipmentController {
    constructor(private readonly equipmentService: EquipmentService) { }

    @Get()
    findAll(
        @Query('type') type?: 'camera' | 'laptop' | 'sensor' | 'projector',
        @Query('status') status?: 'available' | 'borrowed' | 'repair',
        @Query('page') page = '1',
        @Query('limit') limit = '50',
    ) {
        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        if (!Number.isInteger(pageNumber) || pageNumber < 1) {
            throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
        }
        if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
            throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
        }
        return this.equipmentService.findAll(type, status, pageNumber, limitNumber);
    }

    @Get('search')
    search(@Query('q') q?: string) {
        if (!q || q.trim() === '') {
            throw new BadRequestException('q ต้องไม่เป็นค่าว่าง');
        }
        return this.equipmentService.search(q);
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.equipmentService.findOne(id);
    }

    @Post()
    create(@Body() dto: CreateEquipmentDto) {
        return this.equipmentService.create(dto);
    }

    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEquipmentDto) {
        return this.equipmentService.update(id, dto);
    }

    @Delete(':id')
    @HttpCode(204)
    remove(@Param('id', ParseIntPipe) id: number): void {
        this.equipmentService.remove(id);
    }
}
