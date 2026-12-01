import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BooksModule } from './books/books.module.js';
import { EquipmentModule } from './equipments/equipment.module.js';
import { MenusModule } from './menus/menus.module.js';
import { BookingModule } from './meets/booking.module.js';

@Module({
  imports: [BooksModule, EquipmentModule, MenusModule, BookingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
