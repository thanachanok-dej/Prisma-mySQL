import { Module } from '@nestjs/common';
<<<<<<< HEAD
import { PrismaService } from './prisma.service.js';
 
=======
import { PrismaService } from '../prisma/prisma.service.js';

>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
<<<<<<< HEAD
export class PrismaModule {}
=======
export class PrismaModule {}
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
