import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AnalysisRun } from '../analysis-run/entities/analysis-run.entity';
import { MetricResultController } from './metric-result.controller';
import { MetricResult } from './entities/metric-result.entity';
import { MetricResultService } from './metric-result.service';

@Module({
  imports: [TypeOrmModule.forFeature([MetricResult, AnalysisRun])],
  controllers: [MetricResultController],
  providers: [MetricResultService],
  exports: [MetricResultService],
})
export class MetricResultModule {}
