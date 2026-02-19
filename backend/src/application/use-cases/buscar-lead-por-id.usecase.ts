import { Injectable, Inject } from '@nestjs/common';
import { ILeadRepository } from '@domain/repositories/lead.repository.interface';
import { LEAD_REPOSITORY_TOKEN } from '@domain/repositories/repository.tokens';
import { EntityNotFoundException } from '@domain/exceptions/domain.exceptions';
import {
  BuscarLeadPorIdInputDTO,
  BuscarLeadPorIdOutputDTO,
} from '../dtos/buscar-lead-por-id.dto';

@Injectable()
export class BuscarLeadPorIdUseCase {
  constructor(
    @Inject(LEAD_REPOSITORY_TOKEN)
    private readonly leadRepository: ILeadRepository,
  ) {}

  async execute(
    input: BuscarLeadPorIdInputDTO,
  ): Promise<BuscarLeadPorIdOutputDTO> {
    const lead = await this.leadRepository.findById(input.id);

    if (!lead) {
      throw new EntityNotFoundException('Lead', input.id);
    }

    return {
      id: lead.id,
      nomeCompleto: lead.nomeCompleto,
      email: lead.email,
      telefone: lead.telefone,
      unidades: lead.unidades.map((unidade) => ({
        id: unidade.id,
        codigoDaUnidadeConsumidora: unidade.codigoDaUnidadeConsumidora,
        modeloFasico: unidade.modeloFasico,
        enquadramento: unidade.enquadramento,
        consumoMedio: unidade.getConsumoMedio(),
        consumoTotal: unidade.getConsumoTotal(),
        historicoDeConsumo: unidade.historicoDeConsumo.map((consumo) => ({
          id: consumo.id,
          consumoForaPontaEmKWH: consumo.consumoForaPontaEmKWH,
          mesDoConsumo: consumo.mesDoConsumo.toISOString(),
        })),
      })),
      createdAt: lead.createdAt.toISOString(),
      updatedAt: lead.updatedAt.toISOString(),
    };
  }
}
