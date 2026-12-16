import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AnalysisRun } from '../analysis-run/entities/analysis-run.entity';
import { InsightController } from './insight.controller';
import { Insight } from './entities/insight.entity';
import { InsightService } from './insight.service';

@Module({
  imports: [TypeOrmModule.forFeature([Insight, AnalysisRun])],
  controllers: [InsightController],
  providers: [InsightService],
  exports: [InsightService],
})
export class InsightModule {}
