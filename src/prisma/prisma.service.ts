import 'dotenv/config';
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client.js';
<<<<<<< HEAD
 
@Injectable()
export class PrismaService extends PrismaClient
  implements OnModuleInit, OnModuleDestroy {
=======

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
  constructor() {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('ต้องกำหนด DATABASE_URL');
    super({ adapter: new PrismaMariaDb(url) });
  }
<<<<<<< HEAD
 
  async onModuleInit() {
    await this.$connect();
  }
 
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
=======

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
