import { Module } from '@nestjs/common';
import { LEAD_REPOSITORY_TOKEN } from '@domain/repositories/repository.tokens';
import { PrismaLeadRepository } from './prisma-lead.repository';
import { PrismaModule } from '../database/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [
    {
      provide: LEAD_REPOSITORY_TOKEN,
      useClass: PrismaLeadRepository,
    },
  ],
  exports: [LEAD_REPOSITORY_TOKEN],
})
export class RepositoryModule {}
