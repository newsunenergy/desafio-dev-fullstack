import { Injectable } from '@nestjs/common';
import { CreateLeadDto } from './dto/create-lead.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class LeadsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createLeadDto: CreateLeadDto) {
    const { informacoesDaFatura, ...leadData } = createLeadDto;

    return this.prisma.lead.create({
      data: {
        ...leadData,
        unidades: {
          create: informacoesDaFatura.map((fatura) => ({
            codigoDaUnidadeConsumidora: fatura.codigoDaUnidadeConsumidora,
            modeloFasico: fatura.modeloFasico,
            enquadramento: fatura.enquadramento,
            historicoDeConsumoEmKWH: {
              create: fatura.historicoDeConsumoEmKWH.map((consumo) => ({
                consumoForaPontaEmKWH: consumo.consumoForaPontaEmKWH,
                mesDoConsumo: new Date(consumo.mesDoConsumo),
              })),
            },
          })),
        },
      },
      include: {
        unidades: {
          include: {
            historicoDeConsumoEmKWH: true,
          },
        },
      },
    });
  }

  findAll() {
    return this.prisma.lead.findMany({
      include: {
        unidades: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  findOne(id: string) {
    return this.prisma.lead.findUnique({
      where: { id },
      include: {
        unidades: {
          include: {
            historicoDeConsumoEmKWH: true,
          },
        },
      },
    });
  }
}
