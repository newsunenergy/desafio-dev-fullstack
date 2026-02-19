import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './infra/database/prisma/prisma.module';
import { RepositoryModule } from './infra/repositories/repository.module';
import { UseCasesModule } from './application/use-cases/use-cases.module';
import { PresentationModule } from './presentation/presentation.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    RepositoryModule,
    UseCasesModule,
    PresentationModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
