import { IsOptional, IsString } from 'class-validator';

export class FilterLeadsDto {
  @IsOptional()
  @IsString()
  nome?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  codigoDaUnidadeConsumidora?: string;
}
