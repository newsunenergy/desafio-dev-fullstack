import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseInterceptors,
  UploadedFiles,
  BadRequestException,
} from '@nestjs/common';
import { LeadsService } from './leads.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { FilterLeadsDto } from './dto/filter-leads.dto';
import { FilesInterceptor } from '@nestjs/platform-express';

@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  @UseInterceptors(FilesInterceptor('files'))
  create(
    @Body() createLeadDto: CreateLeadDto,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    if (!files || files.length === 0) {
      throw new BadRequestException(
        'É necessário enviar pelo menos uma fatura.',
      );
    }
    return this.leadsService.create(createLeadDto, files);
  }

  @Get()
  findAll(@Query() filters: FilterLeadsDto) {
    return this.leadsService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.leadsService.findOne(id);
  }
}
