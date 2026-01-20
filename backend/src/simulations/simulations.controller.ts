import { Controller, Get, Param, Post, Body, Query } from '@nestjs/common';
import { ApiOkResponse, ApiParam, ApiTags } from '@nestjs/swagger';
import { CreateSimulationDto } from './dto/create-simulation.dto';
import { ListSimulationsQueryDto } from './dto/list-simulations.query.dto';
import { SimulationsService } from './application/simulations.service';

@ApiTags('simulations')
@Controller('simulations')
export class SimulationsController {
  constructor(private readonly service: SimulationsService) {}

  @Post()
  @ApiOkResponse({ description: 'Simulação registrada com sucesso' })
  create(@Body() dto: CreateSimulationDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOkResponse({ description: 'Listagem de simulações' })
  list(@Query() query: ListSimulationsQueryDto) {
    return this.service.list(query);
  }

  @Get(':id')
  @ApiParam({ name: 'id', description: 'ID do lead/simulação (uuid)' })
  @ApiOkResponse({ description: 'Simulação encontrada' })
  getById(@Param('id') id: string) {
    return this.service.getById(id);
  }
}
