import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AnalysisRunModule } from '../analysis-run/analysis-run.module';
import { MetricResultModule } from '../metric-result/metric-result.module';
import { InsightModule } from '../insight/insight.module';
import { RecommendationModule } from '../recommendation/recommendation.module';

import { AnalysisRun } from '../analysis-run/entities/analysis-run.entity';
import { ContentItem } from '../content-item/entities/content-item.entity';
import { ContentMetricSnapshot } from '../content-metric-snapshot/entities/content-metric-snapshot.entity';
import { PageSnapshot } from '../page-snapshot/entities/page-snapshot.entity';

import { AnalysisDataCollectorService } from './collectors/analysis-data-collector.service';
import { ContentMetricsCalculatorService } from './calculators/content-metrics-calculator.service';
import { ContentPerformanceAnalyzerService } from './analyzers/content-performance-analyzer.service';
import { InsightGeneratorService } from './generators/insight-generator.service';
import { RecommendationGeneratorService } from './generators/recommendation-generator.service';
import { RecommendationOptimizerService } from './optimizers/recommendation-optimizer.service';

import { AnalysisEngineOrchestratorService } from './analysis-engine-orchestrator.service';
import { AnalysisEngineController } from './analysis-engine.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AnalysisRun,
      ContentItem,
      ContentMetricSnapshot,
      PageSnapshot,
    ]),
    AnalysisRunModule,
    MetricResultModule,
    InsightModule,
    RecommendationModule,
  ],
  controllers: [AnalysisEngineController],
  providers: [
    AnalysisDataCollectorService,
    ContentMetricsCalculatorService,
    ContentPerformanceAnalyzerService,
    InsightGeneratorService,
    RecommendationGeneratorService,
    RecommendationOptimizerService,
    AnalysisEngineOrchestratorService,
  ],
  exports: [
    AnalysisDataCollectorService,
    ContentMetricsCalculatorService,
    ContentPerformanceAnalyzerService,
    InsightGeneratorService,
    RecommendationGeneratorService,
    RecommendationOptimizerService,
    AnalysisEngineOrchestratorService,
  ],
})
export class AnalysisEngineModule {}
