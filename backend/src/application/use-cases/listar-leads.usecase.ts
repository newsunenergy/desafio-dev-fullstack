import { Injectable, Inject } from '@nestjs/common';
import { ILeadRepository } from '@domain/repositories/lead.repository.interface';
import { LEAD_REPOSITORY_TOKEN } from '@domain/repositories/repository.tokens';
import {
  ListarLeadsInputDTO,
  ListarLeadsOutputDTO,
} from '../dtos/listar-leads.dto';

@Injectable()
export class ListarLeadsUseCase {
  constructor(
    @Inject(LEAD_REPOSITORY_TOKEN)
    private readonly leadRepository: ILeadRepository,
  ) {}

  async execute(input?: ListarLeadsInputDTO): Promise<ListarLeadsOutputDTO> {
    const leads = await this.leadRepository.findAll({
      nome: input?.nome,
      email: input?.email,
      codigoDaUnidadeConsumidora: input?.codigoDaUnidadeConsumidora,
      page: input?.page || 1,
      limit: input?.limit || 10,
    });

    return {
      leads: leads.map((lead) => ({
        id: lead.id,
        nomeCompleto: lead.nomeCompleto,
        email: lead.email,
        telefone: lead.telefone,
        unidades: lead.unidades.map((unidade) => ({
          id: unidade.id,
          codigoDaUnidadeConsumidora: unidade.codigoDaUnidadeConsumidora,
          modeloFasico: unidade.modeloFasico,
          enquadramento: unidade.enquadramento,
          historicoDeConsumo: unidade.historicoDeConsumo.map((consumo) => ({
            id: consumo.id,
            consumoForaPontaEmKWH: consumo.consumoForaPontaEmKWH,
            mesDoConsumo: consumo.mesDoConsumo.toISOString(),
            createdAt: consumo.createdAt.toISOString(),
            updatedAt: consumo.updatedAt.toISOString(),
          })),
          createdAt: unidade.createdAt.toISOString(),
          updatedAt: unidade.updatedAt.toISOString(),
        })),
        createdAt: lead.createdAt.toISOString(),
        updatedAt: lead.updatedAt.toISOString(),
      })),
    };
  }
}
