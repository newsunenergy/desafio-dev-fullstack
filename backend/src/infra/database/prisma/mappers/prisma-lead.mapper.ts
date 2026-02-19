import { Lead as PrismaLead, Unidade as PrismaUnidade, Consumo as PrismaConsumo } from '@prisma/client';
import { Lead } from '@domain/entities/lead.entity';
import { Unidade } from '@domain/entities/unidade.entity';
import { Consumo } from '@domain/entities/consumo.entity';

type PrismaLeadWithRelations = PrismaLead & {
  unidades: (PrismaUnidade & {
    historicoDeConsumo: PrismaConsumo[];
  })[];
};

export class PrismaLeadMapper {
  static toDomain(prismaLead: PrismaLeadWithRelations): Lead {
    const unidades = prismaLead.unidades.map((prismaUnidade: any) => {
      const consumos = prismaUnidade.historicoDeConsumo.map(
        (prismaConsumo: any) =>
          new Consumo(
            prismaConsumo.id,
            prismaConsumo.consumoForaPontaEmKWH,
            prismaConsumo.mesDoConsumo,
            prismaConsumo.createdAt,
            prismaConsumo.updatedAt,
          ),
      );

      return new Unidade(
        prismaUnidade.id,
        prismaUnidade.codigoDaUnidadeConsumidora,
        prismaUnidade.modeloFasico as 'monofasico' | 'bifasico' | 'trifasico',
        prismaUnidade.enquadramento as 'A4' | 'B1' | 'B2' | 'B3',
        consumos,
        prismaUnidade.createdAt,
        prismaUnidade.updatedAt,
      );
    });

    return new Lead(
      prismaLead.id,
      prismaLead.nomeCompleto,
      prismaLead.email,
      prismaLead.telefone,
      unidades,
      prismaLead.createdAt,
      prismaLead.updatedAt,
    );
  }

  static toPrisma(lead: Lead) {
    return {
      id: lead.id,
      nomeCompleto: lead.nomeCompleto,
      email: lead.email,
      telefone: lead.telefone,
      createdAt: lead.createdAt,
      updatedAt: lead.updatedAt,
      unidades: {
        create: lead.unidades.map((unidade) => ({
          id: unidade.id,
          codigoDaUnidadeConsumidora: unidade.codigoDaUnidadeConsumidora,
          modeloFasico: unidade.modeloFasico,
          enquadramento: unidade.enquadramento,
          createdAt: unidade.createdAt,
          updatedAt: unidade.updatedAt,
          historicoDeConsumo: {
            create: unidade.historicoDeConsumo.map((consumo) => ({
              id: consumo.id,
              consumoForaPontaEmKWH: consumo.consumoForaPontaEmKWH,
              mesDoConsumo: consumo.mesDoConsumo,
              createdAt: consumo.createdAt,
              updatedAt: consumo.updatedAt,
            })),
          },
        })),
      },
    };
  }
}
