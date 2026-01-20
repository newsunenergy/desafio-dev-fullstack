import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class ListSimulationsQueryDto {
  @ApiPropertyOptional({ description: 'Filtrar por nome (contém)' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  nomeCompleto?: string;

  @ApiPropertyOptional({ description: 'Filtrar por email (contém)' })
  @IsOptional()
  @IsString()
  @MaxLength(160)
  email?: string;

  @ApiPropertyOptional({ description: 'Filtrar por telefone (contém)' })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  telefone?: string;

  @ApiPropertyOptional({ description: 'Filtrar por codigo da unidade consumidora (contém)' })
  @IsOptional()
  @IsString()
  @MaxLength(40)
  unidadeConsumidora?: string;

  @ApiPropertyOptional({ description: 'Paginação: quantos pular', example: 0 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(0)
  skip?: number;

  @ApiPropertyOptional({ description: 'Paginação: quantos retornar', example: 20 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  @Max(100)
  take?: number;
}
