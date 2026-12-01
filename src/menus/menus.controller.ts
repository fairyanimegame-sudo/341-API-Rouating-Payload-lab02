import { MenusService } from './menus.service.js';
import { CreateMenuDto } from '../dto/create-menu.dto.js';
import { UpdateMenuDto } from '../dto/update-menu.dto.js';
import { BadRequestException, Body, Controller, Delete, HttpCode, Param, Get, Post, Query, ParseIntPipe, Patch } from '@nestjs/common';

const MAX_LIMIT = 50;

@Controller({ path: 'menus', version: '1' })
export class MenusController {
    constructor(private readonly menusService: MenusService) { }

    @Get()
    findAll(
        @Query('category') category?: 'rice' | 'noodle' | 'drink' | 'dessert',
        @Query('page') page = '1',
        @Query('limit') limit = '10',
    ) {
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (limitNumber > MAX_LIMIT) {
            throw new BadRequestException(`Limit cannot exceed ${MAX_LIMIT}`);
        }
        if (!Number.isInteger(pageNumber) || pageNumber < 1) {
            throw new BadRequestException('Page must be an integer greater than or equal to 1');
        }
        return this.menusService.findAll(category, pageNumber, limitNumber);
    }

    @Get('search')
    search(@Query('q') q?: string) {
        if (!q || q.trim() === '') {
            throw new BadRequestException('Search query cannot be empty');
        }
        return this.menusService.search(q.trim());
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.menusService.findOne(id);
    }

    @Post()
    create(@Body() dto: CreateMenuDto) {
        return this.menusService.create(dto);
    }

    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMenuDto) {
        return this.menusService.update(id, dto);
    }

    @Delete(':id')
    @HttpCode(204)
    remove(@Param('id', ParseIntPipe) id: number): void {
        this.menusService.remove(id);
    }
}