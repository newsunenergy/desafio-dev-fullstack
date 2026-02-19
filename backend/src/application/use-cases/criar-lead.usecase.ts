import { Injectable, Inject } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Lead } from '@domain/entities/lead.entity';
import { Unidade } from '@domain/entities/unidade.entity';
import { Consumo } from '@domain/entities/consumo.entity';
import { ILeadRepository } from '@domain/repositories/lead.repository.interface';
import { LEAD_REPOSITORY_TOKEN } from '@domain/repositories/repository.tokens';
import {
  UniqueConstraintException,
  BusinessRuleException,
} from '@domain/exceptions/domain.exceptions';
import {
  CriarLeadInputDTO,
  CriarLeadOutputDTO,
} from '../dtos/criar-lead.dto';

@Injectable()
export class CriarLeadUseCase {
  constructor(
    @Inject(LEAD_REPOSITORY_TOKEN)
    private readonly leadRepository: ILeadRepository,
  ) {}

  async execute(input: CriarLeadInputDTO): Promise<CriarLeadOutputDTO> {
    // Validar email único
    await this.validateEmailUnique(input.email);

    // Validar códigos de unidade únicos
    await this.validateUnidadesUnique(input.informacoesDaFatura);

    // Validar que cada unidade tem exatamente 12 meses
    this.validateHistoricoDeConsumo(input.informacoesDaFatura);

    // Criar entidades de domínio
    const unidades = this.createUnidades(input.informacoesDaFatura);

    const lead = new Lead(
      randomUUID(),
      input.nomeCompleto,
      input.email,
      input.telefone,
      unidades,
    );

    // Persistir
    const leadSalvo = await this.leadRepository.create(lead);

    // Retornar DTO
    return this.toOutputDTO(leadSalvo);
  }

  private async validateEmailUnique(email: string): Promise<void> {
    const emailExiste = await this.leadRepository.existsByEmail(email);
    if (emailExiste) {
      throw new UniqueConstraintException('Email', email);
    }
  }

  private async validateUnidadesUnique(
    informacoesDaFatura: CriarLeadInputDTO['informacoesDaFatura'],
  ): Promise<void> {
    for (const info of informacoesDaFatura) {
      const codigoExiste =
        await this.leadRepository.existsByCodigoDaUnidadeConsumidora(
          info.codigoDaUnidadeConsumidora,
        );
      if (codigoExiste) {
        throw new UniqueConstraintException(
          'Código da unidade consumidora',
          info.codigoDaUnidadeConsumidora,
        );
      }
    }
  }

  private validateHistoricoDeConsumo(
    informacoesDaFatura: CriarLeadInputDTO['informacoesDaFatura'],
  ): void {
    for (const info of informacoesDaFatura) {
      if (info.historicoDeConsumoEmKWH.length !== 12) {
        throw new BusinessRuleException(
          `Unidade ${info.codigoDaUnidadeConsumidora} deve ter exatamente 12 meses de histórico`,
        );
      }
    }
  }

  private createUnidades(
    informacoesDaFatura: CriarLeadInputDTO['informacoesDaFatura'],
  ): Unidade[] {
    return informacoesDaFatura.map((info) => {
      const consumos = info.historicoDeConsumoEmKWH.map(
        (consumo) =>
          new Consumo(
            randomUUID(),
            consumo.consumoForaPontaEmKWH,
            new Date(consumo.mesDoConsumo),
          ),
      );

      return new Unidade(
        randomUUID(),
        info.codigoDaUnidadeConsumidora,
        info.modeloFasico,
        info.enquadramento,
        consumos,
      );
    });
  }

  private toOutputDTO(lead: Lead): CriarLeadOutputDTO {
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
        historicoDeConsumo: unidade.historicoDeConsumo.map((consumo) => ({
          id: consumo.id,
          consumoForaPontaEmKWH: consumo.consumoForaPontaEmKWH,
          mesDoConsumo: consumo.mesDoConsumo.toISOString(),
        })),
      })),
      createdAt: lead.createdAt.toISOString(),
    };
  }
}
