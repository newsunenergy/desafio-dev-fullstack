import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateSimulationDto {
  @ApiProperty({ example: 'Nome Completo' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  nomeCompleto!: string;

  @ApiProperty({ example: 'exemplo@email.com', description: 'Deve ser único' })
  @IsEmail({}, { message: 'E-mail inválido' })
  @IsNotEmpty()
  @MaxLength(160)
  email!: string;

  @ApiProperty({ example: '11 99999-0000' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  telefone!: string;

  @ApiProperty({
    description:
      'Uma ou mais contas de energia. A API vai decodificar.',
    isArray: true,
  })
  @IsArray()
  @ArrayMinSize(1)
  @IsNotEmpty({ each: true })
  informacoesDaFatura!: any[];
}
