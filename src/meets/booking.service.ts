
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import {
  Booking,
  BookingRoom,
  bookings,
  CreateBookingInput,
  UpdateBookingInput,
} from './booking.data.js';

@Injectable()
export class BookingService {
  private items: Booking[] = [...bookings];
  private nextId = 11;

  private readonly validRooms: BookingRoom[] = [
    'R301',
    'R302',
    'R401',
    'R402',
  ];

  // ตรวจสอบวันที่
  private validateDate(date: string): void {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new BadRequestException(
        'date ต้องอยู่ในรูปแบบ YYYY-MM-DD',
      );
    }
  }

  // ตรวจสอบข้อมูล Booking
  private validateBooking(
    input: CreateBookingInput | UpdateBookingInput,
  ): void {
    if (
      input.room !== undefined &&
      !this.validRooms.includes(input.room)
    ) {
      throw new BadRequestException('room ไม่ถูกต้อง');
    }

    if (input.bookedBy !== undefined) {
      if (
        typeof input.bookedBy !== 'string' ||
        input.bookedBy.trim().length < 1 ||
        input.bookedBy.length > 80
      ) {
        throw new BadRequestException(
          'bookedBy ต้องมีความยาว 1-80 ตัวอักษร',
        );
      }
    }

    if (input.date !== undefined) {
      this.validateDate(input.date);
    }

    if (input.startHour !== undefined) {
      if (
        !Number.isInteger(input.startHour) ||
        input.startHour < 8 ||
        input.startHour > 18
      ) {
        throw new BadRequestException(
          'startHour ต้องเป็นจำนวนเต็มระหว่าง 8-18',
        );
      }
    }

    if (input.hours !== undefined) {
      if (
        !Number.isInteger(input.hours) ||
        input.hours < 1 ||
        input.hours > 4
      ) {
        throw new BadRequestException(
          'hours ต้องเป็นจำนวนเต็มระหว่าง 1-4',
        );
      }
    }
  }

  // GET: รายการทั้งหมด + Filter + Pagination
  findAll(
    room: BookingRoom | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    if (room && !this.validRooms.includes(room)) {
      throw new BadRequestException('room ไม่ถูกต้อง');
    }

    if (date) {
      this.validateDate(date);
    }

    const filtered = this.items.filter((booking) => {
      const roomMatch = room
        ? booking.room === room
        : true;

      const dateMatch = date
        ? booking.date === date
        : true;

      return roomMatch && dateMatch;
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

  // GET: Search จากชื่อผู้จอง
  search(keyword: string): Booking[] {
    const k = keyword.trim().toLowerCase();

    return this.items.filter((booking) =>
      booking.bookedBy.toLowerCase().includes(k),
    );
  }

  // GET: ค้นหาตาม ID
  findOne(id: number): Booking {
    const booking = this.items.find(
      (item) => item.id === id,
    );

    if (!booking) {
      throw new NotFoundException(
        `Booking with id ${id} not found`,
      );
    }

    return booking;
  }

  // POST: สร้าง Booking
  create(input: CreateBookingInput): Booking {
    this.validateBooking(input);

    const booking: Booking = {
      id: this.nextId++,
      ...input,
    };

    this.items.push(booking);

    return booking;
  }

  // PATCH: แก้ไข Booking
  update(
    id: number,
    changes: UpdateBookingInput,
  ): Booking {
    const booking = this.findOne(id);

    this.validateBooking(changes);

    Object.assign(booking, changes);

    return booking;
  }

  // DELETE: ลบ Booking
  remove(id: number): void {
    const booking = this.findOne(id);

    this.items.splice(
      this.items.indexOf(booking),
      1,
    );
  }
}
