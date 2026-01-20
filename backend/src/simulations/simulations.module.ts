import { Module } from '@nestjs/common';
import { SimulationsController } from './simulations.controller';
import { SimulationsService } from './application/simulations.service';
import { PrismaSimulationsRepository } from './infra/prisma-simulations.repository';

@Module({
  controllers: [SimulationsController],
  providers: [
    SimulationsService,
    PrismaSimulationsRepository,
    { provide: 'SimulationsRepository', useExisting: PrismaSimulationsRepository },
  ],
})
export class SimulationsModule {}
