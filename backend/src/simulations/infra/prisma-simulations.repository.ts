import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Lead } from '../domain/entities';
import { ListFilters, SimulationsRepository } from '../domain/simulations.repository';

function toDomain(lead: any): Lead {
  const leadBase: Lead = {
    id: lead.id,
    nomeCompleto: lead.nomeCompleto,
    email: lead.email,
    telefone: lead.telefone,
    createdAt: new Date(lead.createdAt),
    unidades: [],
  };

  const unidades = (lead.unidades ?? []).map((unidade: any) => {
    const unidadeBase = {
      id: unidade.id,
      codigoDaUnidadeConsumidora: unidade.codigoDaUnidadeConsumidora,
      modeloFasico: unidade.modeloFasico,
      enquadramento: unidade.enquadramento,
      historicoDeConsumoEmKWH: [],
    };

    unidadeBase.historicoDeConsumoEmKWH = (unidade.historicoDeConsumoEmKWH ?? []).map(
      (consumo: any) => ({
        id: consumo.id,
        consumoForaPontaEmKWH: consumo.consumoForaPontaEmKWH,
        mesDoConsumo: new Date(consumo.mesDoConsumo),
      })
    );

    return unidadeBase;
  });

  leadBase.unidades = unidades;
  return leadBase;
}

@Injectable()
export class PrismaSimulationsRepository implements SimulationsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findExistingConsumerUnitCodes(codes: string[]): Promise<string[]> {
    if (codes.length === 0) return [];
    const unidades = await this.prisma.unidade.findMany({
      where: { codigoDaUnidadeConsumidora: { in: codes } },
      select: { codigoDaUnidadeConsumidora: true },
    });
    return unidades.map((u) => u.codigoDaUnidadeConsumidora);
  }

  async createLeadWithAccounts(input: {
    nomeCompleto: string;
    email: string;
    telefone: string;
    informacoesDaFatura: Array<{
      codigoDaUnidadeConsumidora: string //unit_key
      modeloFasico: string //phaseModel
      enquadramento: string //chargingModel
      mesDeReferencia: Date
      consumoEmReais: number //valor
      historicoDeConsumoEmKWH: {
      consumoForaPontaEmKWH: number //consumo_fp
      mesDoConsumo: Date //consumo_date
    }[]
    }>;
  }): Promise<Lead> {
    const lead = await this.prisma.lead.create({
      data: {
        nomeCompleto: input.nomeCompleto,
        email: input.email,
        telefone: input.telefone,
        unidades: {
          create: input.informacoesDaFatura.map((unidade) => ({
            codigoDaUnidadeConsumidora: unidade.codigoDaUnidadeConsumidora,
            modeloFasico: unidade.modeloFasico,
            enquadramento: unidade.enquadramento,
            historicoDeConsumoEmKWH: {
              create: unidade.historicoDeConsumoEmKWH.map((consumo) => ({
                consumoForaPontaEmKWH: consumo.consumoForaPontaEmKWH,
                mesDoConsumo: consumo.mesDoConsumo,
              })),
            },
          })),
        },
      },
      include: {
        unidades: { include: { historicoDeConsumoEmKWH: true } },
      },
    });

    return toDomain(lead);
  }

  async findById(id: string): Promise<Lead | null> {
    const lead = await this.prisma.lead.findUnique({
      where: { id },
      include: {
        unidades: { include: { historicoDeConsumoEmKWH: true } },
      },
    });
    if (!lead) return null;
    return toDomain(lead);
  }

  async list(filters: ListFilters): Promise<{ data: Lead[]; total: number }> {
    const where: any = {};
    if (filters.nomeCompleto) where.nomeCompleto = { contains: filters.nomeCompleto.trim() };
    if (filters.email) where.email = { contains: filters.email.trim() };
    if (filters.telefone) where.telefone = { contains: filters.telefone.trim() };
    if (filters.unidadeConsumidora) {
      where.unidades = {
        some: {
          codigoDaUnidadeConsumidora: { contains: filters.unidadeConsumidora.trim() },
        },
      };
    }


    const [total, leads] = await this.prisma.$transaction([
      this.prisma.lead.count({ where }),
      this.prisma.lead.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        include: {
          unidades: { include: { historicoDeConsumoEmKWH: true } },
        },
      }),
    ]);

    return {
      total,
      data: leads.map(toDomain),
    };
  }
}
