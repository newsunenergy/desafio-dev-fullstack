/// <reference types="multer" />
import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { CreateLeadDto } from './dto/create-lead.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';
import * as FormData from 'form-data';
import { AxiosError } from 'axios';

export interface MagicPdfResponse {
  unit_key: string;
  chargingModel: string;
  phaseModel: string;
  invoice: Array<{
    consumo_fp: number;
    consumo_date: string;
  }>;
}

@Injectable()
export class LeadsService {
  private readonly logger = new Logger(LeadsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly httpService: HttpService,
  ) {}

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

  async extractDataFromPdf(
    file: Express.Multer.File,
  ): Promise<MagicPdfResponse> {
    if (!file) {
      throw new BadRequestException('Arquivo não enviado');
    }

    const formData = new FormData();
    formData.append('file', Buffer.from(file.buffer), file.originalname);

    try {
      const { data } = await firstValueFrom(
        this.httpService.post<MagicPdfResponse>(
          'https://magic-pdf.solarium.newsun.energy/v1/magic-pdf',
          formData,
          {
            headers: {
              ...formData.getHeaders(),
            },
          },
        ),
      );

      return data;
    } catch (error) {
      const err = error as AxiosError;

      this.logger.error(
        `Erro na API Magic PDF: ${err.message}`,
        err.response?.data,
      );

      throw new BadRequestException('Falha ao processar o PDF na API externa.');
    }
  }
}
