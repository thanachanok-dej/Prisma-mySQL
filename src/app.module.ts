import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
<<<<<<< HEAD
import { BooksModule } from './books/books.module.js';
import { EquipmentsModule } from './equipments/equipments.module.js';
import { MenusModule } from './menus/menus.module.js';
import { BookingModule } from './booking/booking.module.js';

@Module({
  imports: [BooksModule, EquipmentsModule, MenusModule, BookingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
=======
import { EquipmentsModule } from './equipments/equipments.module.js';
import { MenusModule } from './menus/menus.module.js';
import { BookingsModule } from './bookings/bookings.module.js';

@Module({
  imports: [EquipmentsModule, MenusModule, BookingsModule],   // เอา BooksModule ออก
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
