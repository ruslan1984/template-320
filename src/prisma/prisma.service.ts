import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';
import 'dotenv/config';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor() {
    const POSTGRES_USER = process.env.POSTGRES_USER;
    const POSTGRES_PASSWORD = process.env.POSTGRES_PASSWORD;
    const POSTGRES_DB = process.env.POSTGRES_DB;

    const connectionString = `postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@db:5432/${POSTGRES_DB}`;

    super({
      adapter: new PrismaPg({
        connectionString,
      }),
    });
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
