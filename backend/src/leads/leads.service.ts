/// <reference types="multer" />
import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { CreateLeadDto } from './dto/create-lead.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';
import * as FormData from 'form-data';
import { AxiosError } from 'axios';
import { ModeloFasico, Enquadramento } from '@prisma/client';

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

  async create(
    createLeadDto: CreateLeadDto,
    files: Array<Express.Multer.File>,
  ) {
    const extractions = await Promise.all(
      files.map((file) => this.extractDataFromPdf(file)),
    );

    const unidadesParaSalvar = extractions.map((data) => ({
      codigoDaUnidadeConsumidora: data.unit_key,

      modeloFasico: data.phaseModel as ModeloFasico,
      enquadramento: data.chargingModel as Enquadramento,

      historicoDeConsumoEmKWH: {
        create: data.invoice.map((item) => ({
          consumoForaPontaEmKWH: item.consumo_fp,
          mesDoConsumo: new Date(item.consumo_date),
        })),
      },
    }));

    return this.prisma.lead.create({
      data: {
        nomeCompleto: createLeadDto.nomeCompleto,
        email: createLeadDto.email,
        telefone: createLeadDto.telefone,
        unidades: {
          create: unidadesParaSalvar,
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
        unidades: {
          include: {
            historicoDeConsumoEmKWH: true,
          },
        },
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
      throw new BadRequestException(
        'Arquivo inválido processado internamente.',
      );
    }

    const formData = new FormData();
    formData.append('file', Buffer.from(file.buffer), file.originalname);

    try {
      this.logger.log(
        `Enviando arquivo ${file.originalname} para Magic PDF...`,
      );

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
      throw new BadRequestException(
        `Falha ao processar o arquivo ${file.originalname}.`,
      );
    }
  }
}
