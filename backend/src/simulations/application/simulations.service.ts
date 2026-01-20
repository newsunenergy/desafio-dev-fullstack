import { ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSimulationDto } from '../dto/create-simulation.dto';
import { ListSimulationsQueryDto } from '../dto/list-simulations.query.dto';
import { SimulationsRepository } from '../domain/simulations.repository';

@Injectable()
export class SimulationsService {
  constructor(
    @Inject('SimulationsRepository') private readonly repo: SimulationsRepository,
  ) {}

  async create(dto: CreateSimulationDto) {
    try {
      const seen = new Set<string>();
      const normalizedCodes: string[] = [];
      for (const info of dto.informacoesDaFatura) {
        const code = info.codigoDaUnidadeConsumidora.trim();
        if (seen.has(code)) {
          throw new ConflictException('Código da unidade consumidora duplicado');
        }
        seen.add(code);
        normalizedCodes.push(code);
      }

      const existingCodes = await this.repo.findExistingConsumerUnitCodes(normalizedCodes);
      if (existingCodes.length > 0) {
        throw new ConflictException('Código da unidade consumidora já cadastrado');
      }

      return await this.repo.createLeadWithAccounts({
        nomeCompleto: dto.nomeCompleto,
        email: dto.email,
        telefone: dto.telefone,
        informacoesDaFatura: dto.informacoesDaFatura,
      });
    } catch (err: any) {
      if (err?.code === 'P2002') {
        throw new ConflictException('E-mail já cadastrado');
      }
      throw err;
    }
  }

  async list(query: ListSimulationsQueryDto) {
    return this.repo.list({
      nomeCompleto: query.nomeCompleto,
      email: query.email,
      unidadeConsumidora: query.unidadeConsumidora,
    });
  }

  async getById(id: string) {
    const lead = await this.repo.findById(id);
    if (!lead) throw new NotFoundException('Simulação não encontrada');
    return lead;
  }
}
