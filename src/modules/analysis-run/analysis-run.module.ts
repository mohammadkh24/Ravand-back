import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AnalysisRun } from './entities/analysis-run.entity';
import { SocialPage } from '../social-page/entities/social-page.entity';
import { AnalysisRunController } from './analysis-run.controller';
import { AnalysisRunService } from './analysis-run.service';

@Module({
  imports: [TypeOrmModule.forFeature([AnalysisRun, SocialPage])],
  controllers: [AnalysisRunController],
  providers: [AnalysisRunService],
  exports: [AnalysisRunService],
})
export class AnalysisRunModule {}
