import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AnalysisRun } from '../analysis-run/entities/analysis-run.entity';
import { ContentItem } from '../content-item/entities/content-item.entity';
import { ContentMetricSnapshot } from '../content-metric-snapshot/entities/content-metric-snapshot.entity';
import { PageSnapshot } from '../page-snapshot/entities/page-snapshot.entity';

import { AnalysisDataCollectorService } from './collectors/analysis-data-collector.service';
import { ContentMetricsCalculatorService } from './calculators/content-metrics-calculator.service';
import { ContentPerformanceAnalyzerService } from './analyzers/content-performance-analyzer.service';
import { InsightGeneratorService } from './generators/insight-generator.service';
import { RecommendationGeneratorService } from './generators/recommendation-generator.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AnalysisRun,
      ContentItem,
      ContentMetricSnapshot,
      PageSnapshot,
    ]),
  ],
  providers: [
    AnalysisDataCollectorService,
    ContentMetricsCalculatorService,
    ContentPerformanceAnalyzerService,
    InsightGeneratorService,
    RecommendationGeneratorService,
  ],
  exports: [
    AnalysisDataCollectorService,
    ContentMetricsCalculatorService,
    ContentPerformanceAnalyzerService,
    InsightGeneratorService,
    RecommendationGeneratorService,
  ],
})
export class AnalysisEngineModule {}
