import { Module } from '@nestjs/common';
import { ILeadRepository } from '@domain/repositories/lead.repository.interface';
import { PrismaLeadRepository } from './prisma-lead.repository';
import { PrismaModule } from '../database/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [
    {
      provide: ILeadRepository,
      useClass: PrismaLeadRepository,
    },
  ],
  exports: [ILeadRepository],
})
export class RepositoryModule {}
