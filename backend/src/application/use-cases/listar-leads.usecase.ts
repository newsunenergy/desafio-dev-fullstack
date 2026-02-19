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
        quantidadeUnidades: lead.getQuantidadeUnidades(),
        consumoTotal: lead.getConsumoTotalTodasUnidades(),
        createdAt: lead.createdAt.toISOString(),
      })),
    };
  }
}
