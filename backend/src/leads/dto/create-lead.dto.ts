import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  ValidateNested,
} from 'class-validator';

enum ModeloFasico {
  monofasico = 'monofasico',
  bifasico = 'bifasico',
  trifasico = 'trifasico',
}

enum Enquadramento {
  AX = 'AX',
  B1 = 'B1',
  B2 = 'B2',
  B3 = 'B3',
}

class HistoricoConsumoDto {
  @IsNumber()
  @IsNotEmpty()
  consumoForaPontaEmKWH: number;

  @IsDateString()
  @IsNotEmpty()
  mesDoConsumo: Date;
}

class InformacaoDaFaturaDto {
  @IsString()
  @IsNotEmpty()
  codigoDaUnidadeConsumidora: string;

  @IsEnum(ModeloFasico)
  @IsNotEmpty()
  modeloFasico: ModeloFasico;

  @IsEnum(Enquadramento)
  @IsNotEmpty()
  enquadramento: Enquadramento;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => HistoricoConsumoDto)
  historicoDeConsumoEmKWH: HistoricoConsumoDto[];
}

export class CreateLeadDto {
  @IsString()
  @IsNotEmpty()
  nomeCompleto: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  telefone: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InformacaoDaFaturaDto)
  informacoesDaFatura: InformacaoDaFaturaDto[];
}
