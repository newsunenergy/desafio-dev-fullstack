import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

import { PrismaClient } from '@prisma/client';
import type { PoolConfig } from 'mariadb';

function poolConfigFromDatabaseUrl(databaseUrl: string): PoolConfig {
  const url = new URL(databaseUrl);

  return {
    host: url.hostname,
    port: Number(url.port) || 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ''),
    connectionLimit: 5,
  };
}

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  
  constructor() {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error('DATABASE_URL não definida');
    }

    const cfg = poolConfigFromDatabaseUrl(databaseUrl);
    const adapter = new PrismaMariaDb(cfg);

    super({
      adapter,
      log: ['warn', 'error'],
    });

  }
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();

  }
}
