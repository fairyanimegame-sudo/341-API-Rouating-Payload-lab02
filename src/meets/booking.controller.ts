
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { BookingService } from './booking.service.js';

import type {
  BookingRoom,
  CreateBookingInput,
  UpdateBookingInput,
} from './booking.data.js';

const MAX_LIMIT = 50;

@Controller({
  path: 'bookings',
  version: '1',
})
export class BookingController {
  constructor(
    private readonly bookingService: BookingService,
  ) {}

  // GET: รายการทั้งหมด
  @Get()
  findAll(
    @Query('room') room?: BookingRoom,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (
      !Number.isInteger(pageNumber) ||
      pageNumber < 1
    ) {
      throw new BadRequestException(
        'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป',
      );
    }

    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > MAX_LIMIT
    ) {
      throw new BadRequestException(
        `limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`,
      );
    }

    return this.bookingService.findAll(
      room,
      date,
      pageNumber,
      limitNumber,
    );
  }

  // GET: Search
  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException(
        'q ต้องไม่เป็นค่าว่าง',
      );
    }

    return this.bookingService.search(q);
  }

  // GET: ค้นหาตาม ID
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.bookingService.findOne(id);
  }

  // POST: สร้าง Booking
  @Post()
  create(@Body() dto: CreateBookingInput) {
    return this.bookingService.create(dto);
  }

  // PATCH: แก้ไข Booking
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookingInput,
  ) {
    return this.bookingService.update(id, dto);
  }

  // DELETE: ลบ Booking
  @Delete(':id')
  @HttpCode(204)
  remove(
    @Param('id', ParseIntPipe) id: number,
  ): void {
    this.bookingService.remove(id);
  }
}
