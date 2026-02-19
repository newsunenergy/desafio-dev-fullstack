import {
  Controller,
  Post,
  Get,
  Param,
  Query,
  Body,
  UseInterceptors,
  UploadedFiles,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { CriarLeadUseCase } from '@application/use-cases/criar-lead.usecase';
import { ListarLeadsUseCase } from '@application/use-cases/listar-leads.usecase';
import { BuscarLeadPorIdUseCase } from '@application/use-cases/buscar-lead-por-id.usecase';
import { MagicPdfService } from '@infra/external/magic-pdf.service';
import { CreateLeadDto, ListLeadsQueryDto } from './dtos';

@Controller('leads')
export class LeadController {
  constructor(
    private readonly criarLeadUseCase: CriarLeadUseCase,
    private readonly listarLeadsUseCase: ListarLeadsUseCase,
    private readonly buscarLeadPorIdUseCase: BuscarLeadPorIdUseCase,
    private readonly magicPdfService: MagicPdfService,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('contasDeEnergia', 10))
  async create(
    @Body() body: CreateLeadDto,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    try {
      if (!files || files.length === 0) {
        throw new HttpException(
          'Pelo menos uma conta de energia deve ser enviada',
          HttpStatus.BAD_REQUEST,
        );
      }

      // Processar PDFs em paralelo
      const processedPdfs = await Promise.all(
        files.map(async (file) => {
          const pdfData = await this.magicPdfService.decodePdf(
            file.buffer,
            file.originalname,
          );

          return {
            codigoDaUnidadeConsumidora: pdfData.unit_key,
            modeloFasico: this.magicPdfService.mapToModeloFasico(
              pdfData.phaseModel,
            ),
            enquadramento: this.magicPdfService.mapToEnquadramento(
              pdfData.chargingModel,
            ),
            mesDeReferencia: new Date(),
            consumoEmReais: 0,
            historicoDeConsumoEmKWH: pdfData.consumption_history.map(
              (item) => ({
                consumoForaPontaEmKWH: item.consumo_fp,
                mesDoConsumo: new Date(item.consumo_date),
              }),
            ),
          };
        }),
      );

      const result = await this.criarLeadUseCase.execute({
        nomeCompleto: body.nomeCompleto,
        email: body.email,
        telefone: body.telefone,
        informacoesDaFatura: processedPdfs,
      });

      return {
        statusCode: HttpStatus.CREATED,
        message: 'Lead criado com sucesso',
        data: result,
      };
    } catch (error: any) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new HttpException(
        error.message || 'Erro ao criar lead',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Get()
  async findAll(@Query() query: ListLeadsQueryDto) {
    try {
      const result = await this.listarLeadsUseCase.execute({
        nome: query.nome,
        email: query.email,
        codigoDaUnidadeConsumidora: query.codigoDaUnidadeConsumidora,
        page: query.page ? parseInt(query.page.toString()) : 1,
        limit: query.limit ? parseInt(query.limit.toString()) : 10,
      });

      return {
        statusCode: HttpStatus.OK,
        data: result,
      };
    } catch (error: any) {
      throw new HttpException(
        error.message || 'Erro ao listar leads',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const result = await this.buscarLeadPorIdUseCase.execute({ id });

      return {
        statusCode: HttpStatus.OK,
        data: result,
      };
    } catch (error: any) {
      if (error.name === 'EntityNotFoundException') {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }

      throw new HttpException(
        error.message || 'Erro ao buscar lead',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
