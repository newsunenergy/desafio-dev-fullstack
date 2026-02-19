import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';
import * as FormData from 'form-data';
import {
  IMagicPdfService,
  MagicPdfApiResponse,
  MagicPdfResponse,
} from './magic-pdf.interface';

@Injectable()
export class MagicPdfService implements IMagicPdfService {
  private readonly axiosInstance: AxiosInstance;
  private readonly apiUrl: string;

  constructor(private readonly configService: ConfigService) {
    this.apiUrl =
      this.configService.get<string>('MAGIC_PDF_API_URL') ||
      'https://magic-pdf.solarium.newsun.energy/v1/magic-pdf';

    this.axiosInstance = axios.create({
      timeout: 30000, // 30 segundos
    });
  }

  async decodePdf(file: Buffer, filename: string): Promise<MagicPdfResponse> {
    try {
      const formData = new FormData();
      formData.append('file', file, {
        filename,
        contentType: 'application/pdf',
      });

      const response = await this.axiosInstance.post<MagicPdfApiResponse>(
        this.apiUrl,
        formData,
        {
          headers: {
            ...formData.getHeaders(),
          },
        },
      );

      // Mapear 'invoice' da API para 'consumption_history' interno
      const mapped: MagicPdfResponse = {
        unit_key: response.data.unit_key,
        chargingModel: response.data.chargingModel,
        phaseModel: response.data.phaseModel,
        consumption_history: (response.data.invoice || []).map((item) => ({
          consumo_fp: item.consumo_fp,
          consumo_date: item.consumo_date,
        })),
      };

      this.validateResponse(mapped);

      return mapped;
    } catch (error: any) {
      // Re-throw HttpExceptions sem modificar
      if (error instanceof HttpException) {
        throw error;
      }

      if (error.response) {
        throw new HttpException(
          `Erro ao decodificar PDF: ${error.response.data?.message || error.message}`,
          error.response.status || HttpStatus.BAD_GATEWAY,
        );
      }

      if (error.code === 'ECONNABORTED') {
        throw new HttpException(
          'Timeout ao processar PDF. Tente novamente.',
          HttpStatus.REQUEST_TIMEOUT,
        );
      }

      throw new HttpException(
        `Erro ao processar PDF: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private validateResponse(data: MagicPdfResponse): void {
    if (!data.unit_key) {
      throw new HttpException(
        'PDF não contém código da unidade consumidora',
        HttpStatus.BAD_REQUEST,
      );
    }

    if (!data.phaseModel) {
      throw new HttpException(
        'PDF não contém modelo fásico',
        HttpStatus.BAD_REQUEST,
      );
    }

    if (!data.chargingModel) {
      throw new HttpException(
        'PDF não contém enquadramento',
        HttpStatus.BAD_REQUEST,
      );
    }

    if (
      !data.consumption_history ||
      data.consumption_history.length < 1
    ) {
      throw new HttpException(
        'PDF deve conter histórico de consumo',
        HttpStatus.BAD_REQUEST,
      );
    }

    // Limitar a 12 meses mais recentes se vier mais
    if (data.consumption_history.length > 12) {
      data.consumption_history = data.consumption_history.slice(0, 12);
    }
  }

  mapToModeloFasico(phaseModel: string): 'monofasico' | 'bifasico' | 'trifasico' {
    const normalized = phaseModel.toLowerCase().trim();
    
    if (normalized.includes('mono')) return 'monofasico';
    if (normalized.includes('bi')) return 'bifasico';
    if (normalized.includes('tri')) return 'trifasico';

    throw new HttpException(
      `Modelo fásico inválido: ${phaseModel}`,
      HttpStatus.BAD_REQUEST,
    );
  }

  mapToEnquadramento(chargingModel: string): 'A4' | 'B1' | 'B2' | 'B3' {
    const normalized = chargingModel.toUpperCase().trim();
    
    if (['A4', 'B1', 'B2', 'B3'].includes(normalized)) {
      return normalized as 'A4' | 'B1' | 'B2' | 'B3';
    }

    throw new HttpException(
      `Enquadramento inválido: ${chargingModel}`,
      HttpStatus.BAD_REQUEST,
    );
  }
}
