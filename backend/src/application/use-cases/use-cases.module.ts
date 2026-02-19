import { Module } from '@nestjs/common';
import { CriarLeadUseCase } from './criar-lead.usecase';
import { ListarLeadsUseCase } from './listar-leads.usecase';
import { BuscarLeadPorIdUseCase } from './buscar-lead-por-id.usecase';
import { RepositoryModule } from '@infra/repositories/repository.module';

@Module({
  imports: [RepositoryModule],
  providers: [CriarLeadUseCase, ListarLeadsUseCase, BuscarLeadPorIdUseCase],
  exports: [CriarLeadUseCase, ListarLeadsUseCase, BuscarLeadPorIdUseCase],
})
export class UseCasesModule {}
