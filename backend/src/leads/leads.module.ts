import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { LeadsService } from './leads.service';
import { LeadsController } from './leads.controller';

@Module({
  imports: [HttpModule],
  controllers: [LeadsController],
  providers: [LeadsService],
})
export class LeadsModule {}
