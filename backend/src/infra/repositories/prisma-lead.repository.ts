import { Injectable } from '@nestjs/common';
import { Lead } from '@domain/entities/lead.entity';
import {
  ILeadRepository,
  LeadFilters,
} from '@domain/repositories/lead.repository.interface';
import { PrismaService } from '../database/prisma/prisma.service';
import { PrismaLeadMapper } from '../database/prisma/mappers/prisma-lead.mapper';

@Injectable()
export class PrismaLeadRepository implements ILeadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(lead: Lead): Promise<Lead> {
    const data = PrismaLeadMapper.toPrisma(lead);

    const prismaLead = await this.prisma.lead.create({
      data,
      include: {
        unidades: {
          include: {
            historicoDeConsumo: true,
          },
        },
      },
    });

    return PrismaLeadMapper.toDomain(prismaLead);
  }

  async findById(id: string): Promise<Lead | null> {
    const prismaLead = await this.prisma.lead.findUnique({
      where: { id },
      include: {
        unidades: {
          include: {
            historicoDeConsumo: true,
          },
        },
      },
    });

    if (!prismaLead) {
      return null;
    }

    return PrismaLeadMapper.toDomain(prismaLead);
  }

  async findByEmail(email: string): Promise<Lead | null> {
    const prismaLead = await this.prisma.lead.findUnique({
      where: { email },
      include: {
        unidades: {
          include: {
            historicoDeConsumo: true,
          },
        },
      },
    });

    if (!prismaLead) {
      return null;
    }

    return PrismaLeadMapper.toDomain(prismaLead);
  }

  async findAll(filters?: LeadFilters): Promise<Lead[]> {
    const where: any = {};

    if (filters?.nome) {
      where.nomeCompleto = {
        contains: filters.nome,
        mode: 'insensitive',
      };
    }

    if (filters?.email) {
      where.email = {
        contains: filters.email,
        mode: 'insensitive',
      };
    }

    if (filters?.codigoDaUnidadeConsumidora) {
      where.unidades = {
        some: {
          codigoDaUnidadeConsumidora: {
            contains: filters.codigoDaUnidadeConsumidora,
            mode: 'insensitive',
          },
        },
      };
    }

    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    const prismaLeads = await this.prisma.lead.findMany({
      where,
      include: {
        unidades: {
          include: {
            historicoDeConsumo: true,
          },
        },
      },
      skip,
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
    });

    return prismaLeads.map((prismaLead: any) =>
      PrismaLeadMapper.toDomain(prismaLead),
    );
  }

  async existsByEmail(email: string): Promise<boolean> {
    const count = await this.prisma.lead.count({
      where: { email },
    });
    return count > 0;
  }

  async existsByCodigoDaUnidadeConsumidora(codigo: string): Promise<boolean> {
    const count = await this.prisma.unidade.count({
      where: { codigoDaUnidadeConsumidora: codigo },
    });
    return count > 0;
  }

  async update(lead: Lead): Promise<Lead> {
    // Deleta unidades antigas e recria (simplificado)
    await this.prisma.unidade.deleteMany({
      where: { leadId: lead.id },
    });

    const data = PrismaLeadMapper.toPrisma(lead);

    const prismaLead = await this.prisma.lead.update({
      where: { id: lead.id },
      data: {
        nomeCompleto: data.nomeCompleto,
        email: data.email,
        telefone: data.telefone,
        updatedAt: data.updatedAt,
        unidades: data.unidades,
      },
      include: {
        unidades: {
          include: {
            historicoDeConsumo: true,
          },
        },
      },
    });

    return PrismaLeadMapper.toDomain(prismaLead);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.lead.delete({
      where: { id },
    });
  }
}
