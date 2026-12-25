import { Module } from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { MenusController } from './menus.controller.js';
<<<<<<< HEAD

@Module({
=======
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
  controllers: [MenusController],
  providers: [MenusService],
})
export class MenusModule {}
