/// <reference types="multer" />
import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { CreateLeadDto } from './dto/create-lead.dto';
import { FilterLeadsDto } from './dto/filter-leads.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';
import * as FormData from 'form-data';
import { AxiosError } from 'axios';
import { ModeloFasico, Enquadramento } from '@prisma/client';

export interface MagicPdfInvoiceItem {
  consumo_fp: number;
  consumo_date: string;
}

export interface MagicPdfResponse {
  unit_key: string;
  chargingModel: string;
  phaseModel: string;
  invoice: MagicPdfInvoiceItem[];
}

function isValidMagicPdfResponse(data: unknown): data is MagicPdfResponse {
  if (!data || typeof data !== 'object') return false;

  const obj = data as Record<string, unknown>;

  if (typeof obj.unit_key !== 'string') return false;
  if (typeof obj.chargingModel !== 'string') return false;
  if (typeof obj.phaseModel !== 'string') return false;
  if (!Array.isArray(obj.invoice)) return false;

  return obj.invoice.every((item: unknown) => {
    if (!item || typeof item !== 'object') return false;
    const invoiceItem = item as Record<string, unknown>;
    return (
      typeof invoiceItem.consumo_fp === 'number' &&
      typeof invoiceItem.consumo_date === 'string'
    );
  });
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

    if (extractions.length === 0) {
      throw new BadRequestException(
        'Não foi possível extrair dados de nenhuma fatura. Verifique os arquivos enviados.',
      );
    }

    for (const data of extractions) {
      if (!data.invoice || data.invoice.length === 0) {
        throw new BadRequestException(
          `A unidade ${data.unit_key} não possui histórico de consumo. Verifique se o arquivo está correto.`,
        );
      }

      this.logger.log(
        `Unidade ${data.unit_key}: ${data.invoice.length} meses encontrados na resposta da API`,
      );

      if (data.invoice.length < 12) {
        throw new BadRequestException(
          `A unidade ${data.unit_key} deve ter pelo menos 12 meses de histórico de consumo. Encontrados: ${data.invoice.length} meses.`,
        );
      }

      if (data.invoice.length > 12) {
        this.logger.warn(
          `Unidade ${data.unit_key}: ${data.invoice.length} meses encontrados. Usando os últimos 12 meses.`,
        );
        const sortedInvoices = [...data.invoice].sort((a, b) => {
          const dateA = new Date(a.consumo_date).getTime();
          const dateB = new Date(b.consumo_date).getTime();
          return dateB - dateA;
        });
        data.invoice = sortedInvoices.slice(0, 12).reverse();
      } else if (data.invoice.length === 12) {
        data.invoice.sort((a, b) => {
          const dateA = new Date(a.consumo_date).getTime();
          const dateB = new Date(b.consumo_date).getTime();
          return dateA - dateB;
        });
      }
    }

    const validModeloFasico: readonly string[] = [
      'monofasico',
      'bifasico',
      'trifasico',
    ] as const;
    const validEnquadramento: readonly string[] = [
      'AX',
      'B1',
      'B2',
      'B3',
    ] as const;

    for (const data of extractions) {
      if (!validModeloFasico.includes(data.phaseModel.toLowerCase())) {
        throw new BadRequestException(
          `Modelo fásico inválido para unidade ${data.unit_key}: ${data.phaseModel}. Valores aceitos: monofasico, bifasico, trifasico`,
        );
      }
      if (!validEnquadramento.includes(data.chargingModel.toUpperCase())) {
        throw new BadRequestException(
          `Enquadramento inválido para unidade ${data.unit_key}: ${data.chargingModel}. Valores aceitos: AX, B1, B2, B3`,
        );
      }
    }

    const unidadesParaSalvar = extractions.map((data) => ({
      codigoDaUnidadeConsumidora: data.unit_key,
      modeloFasico: data.phaseModel.toLowerCase() as ModeloFasico,
      enquadramento: data.chargingModel.toUpperCase() as Enquadramento,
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

  findAll(filters?: FilterLeadsDto) {
    const where: {
      nomeCompleto?: { contains: string; mode: 'insensitive' };
      email?: { contains: string; mode: 'insensitive' };
      unidades?: {
        some: {
          codigoDaUnidadeConsumidora?: {
            contains: string;
            mode: 'insensitive';
          };
        };
      };
    } = {};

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

    return this.prisma.lead.findMany({
      where: Object.keys(where).length > 0 ? where : undefined,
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
        this.httpService.post<unknown>(
          'https://magic-pdf.solarium.newsun.energy/v1/magic-pdf',
          formData,
          {
            headers: {
              ...formData.getHeaders(),
            },
          },
        ),
      );

      if (!isValidMagicPdfResponse(data)) {
        this.logger.error(
          `Resposta inválida da API Magic PDF para ${file.originalname}`,
          data,
        );
        throw new BadRequestException(
          `Resposta inválida da API Magic PDF para o arquivo ${file.originalname}. Verifique se o arquivo é uma fatura de energia válida.`,
        );
      }

      this.logger.log(
        `Dados extraídos do arquivo ${file.originalname}:`,
        JSON.stringify(
          {
            unit_key: data.unit_key,
            chargingModel: data.chargingModel,
            phaseModel: data.phaseModel,
            invoiceCount: data.invoice.length,
            invoiceDates: data.invoice.map((item) => item.consumo_date),
          },
          null,
          2,
        ),
      );

      return data;
    } catch (error) {
      const err = error as AxiosError<{ message?: string; error?: string }>;
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Erro desconhecido';
      this.logger.error(
        `Erro na API Magic PDF: ${errorMessage}`,
        err.response?.data,
      );
      throw new BadRequestException(
        `Falha ao processar o arquivo ${file.originalname}: ${errorMessage}`,
      );
    }
  }
}
