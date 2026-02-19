import { Module } from '@nestjs/common';
import { LeadController } from './controllers/lead.controller';
import { UseCasesModule } from '@application/use-cases/use-cases.module';
import { MagicPdfService } from '@infra/external/magic-pdf.service';

@Module({
  imports: [UseCasesModule],
  controllers: [LeadController],
  providers: [MagicPdfService],
})
export class PresentationModule {}
