import { Injectable, Logger } from '@nestjs/common';

import { AnalysisRunService } from '../analysis-run/analysis-run.service';
import { MetricResultService } from '../metric-result/metric-result.service';
import { InsightService } from '../insight/insight.service';
import { RecommendationService } from '../recommendation/recommendation.service';

import { AnalysisDataCollectorService } from './collectors/analysis-data-collector.service';
import { ContentMetricsCalculatorService } from './calculators/content-metrics-calculator.service';
import { ContentPerformanceAnalyzerService } from './analyzers/content-performance-analyzer.service';
import { InsightGeneratorService } from './generators/insight-generator.service';
import { RecommendationGeneratorService } from './generators/recommendation-generator.service';

import { CalculatedMetrics } from './interfaces/calculated-metrics.interface';
import { AnalysisStatus } from '../analysis-run/enums/analysis-status.enum';

import { CreateMetricResultDto } from '../metric-result/dto/create-metric-result.dto';

@Injectable()
export class AnalysisEngineOrchestratorService {
  private readonly logger = new Logger(AnalysisEngineOrchestratorService.name);

  constructor(
    private readonly analysisRunService: AnalysisRunService,
    private readonly metricResultService: MetricResultService,
    private readonly insightService: InsightService,
    private readonly recommendationService: RecommendationService,
    private readonly dataCollector: AnalysisDataCollectorService,
    private readonly metricsCalculator: ContentMetricsCalculatorService,
    private readonly performanceAnalyzer: ContentPerformanceAnalyzerService,
    private readonly insightGenerator: InsightGeneratorService,
    private readonly recommendationGenerator: RecommendationGeneratorService,
  ) {}

  async execute(userId: string, analysisRunId: string) {
    let analysisStarted = false;

    try {
      // Verify analysis ownership before changing its status
      await this.analysisRunService.findOne(userId, analysisRunId);

      // Start analysis
      await this.analysisRunService.markAsRunning(analysisRunId);
      analysisStarted = true;

      // Collect analysis data
      const analysisData = await this.dataCollector.collect(
        userId,
        analysisRunId,
      );

      // Calculate metrics
      const metrics = this.metricsCalculator.calculate(analysisData);

      // Analyze content performance
      const performance = this.performanceAnalyzer.analyze(
        analysisData,
        metrics,
      );

      // Generate insights
      const insights = this.insightGenerator.generate(
        analysisData,
        metrics,
        performance,
      );

      // Generate recommendations
      const recommendations = this.recommendationGenerator.generate(
        analysisData,
        metrics,
        performance,
      );

      // Build metric results
      const metricResults = this.buildMetricResults(metrics);

      // Save metric results
      await this.metricResultService.createMany(analysisRunId, metricResults);

      // Save insights
      if (insights.length > 0) {
        await this.insightService.createMany(analysisRunId, insights);
      }

      // Save recommendations
      if (recommendations.length > 0) {
        await this.recommendationService.createMany(
          analysisRunId,
          recommendations,
        );
      }

      // Complete analysis
      await this.analysisRunService.markAsCompleted(analysisRunId);

      return {
        analysisRunId,
        status: AnalysisStatus.COMPLETED,
        metrics,
        performance,
        insightsCount: insights.length,
        recommendationsCount: recommendations.length,
      };
    } catch (error) {
      // Mark analysis as failed if execution has started
      if (analysisStarted) {
        try {
          const errorMessage =
            error instanceof Error
              ? error.message
              : 'خطای ناشناخته در اجرای تحلیل';

          await this.analysisRunService.markAsFailed(
            analysisRunId,
            errorMessage,
          );
        } catch (statusError) {
          this.logger.error(
            'Failed to update analysis status',
            statusError instanceof Error
              ? statusError.stack
              : String(statusError),
          );
        }
      }

      throw error;
    }
  }

  private buildMetricResults(
    metrics: CalculatedMetrics,
  ): CreateMetricResultDto[] {
    const results: CreateMetricResultDto[] = [
      {
        metricKey: 'total_contents',
        value: metrics.content.total,
        unit: 'content',
      },
      {
        metricKey: 'measured_contents',
        value: metrics.content.measured,
        unit: 'content',
      },
      {
        metricKey: 'contents_without_metrics',
        value: metrics.content.withoutMetrics,
        unit: 'content',
      },
      {
        metricKey: 'total_views',
        value: metrics.totals.views,
        unit: 'view',
      },
      {
        metricKey: 'total_likes',
        value: metrics.totals.likes,
        unit: 'like',
      },
      {
        metricKey: 'total_comments',
        value: metrics.totals.comments,
        unit: 'comment',
      },
      {
        metricKey: 'total_shares',
        value: metrics.totals.shares,
        unit: 'share',
      },
      {
        metricKey: 'total_saves',
        value: metrics.totals.saves,
        unit: 'save',
      },
      {
        metricKey: 'total_interactions',
        value: metrics.totals.interactions,
        unit: 'interaction',
      },
      {
        metricKey: 'average_views',
        value: metrics.averages.views,
        unit: 'view',
      },
      {
        metricKey: 'average_likes',
        value: metrics.averages.likes,
        unit: 'like',
      },
      {
        metricKey: 'average_comments',
        value: metrics.averages.comments,
        unit: 'comment',
      },
      {
        metricKey: 'average_interactions',
        value: metrics.averages.interactions,
        unit: 'interaction',
      },
      {
        metricKey: 'posts_count',
        value: metrics.content.posts,
        unit: 'content',
      },
      {
        metricKey: 'reels_count',
        value: metrics.content.reels,
        unit: 'content',
      },
    ];

    if (metrics.engagement.rate !== null) {
      results.push({
        metricKey: 'engagement_rate',
        value: metrics.engagement.rate,
        unit: '%',
      });
    }

    if (metrics.page.followersCount !== null) {
      results.push({
        metricKey: 'followers_count',
        value: metrics.page.followersCount,
        unit: 'follower',
      });
    }

    if (metrics.page.followingCount !== null) {
      results.push({
        metricKey: 'following_count',
        value: metrics.page.followingCount,
        unit: 'following',
      });
    }

    if (metrics.page.postsCount !== null) {
      results.push({
        metricKey: 'page_posts_count',
        value: metrics.page.postsCount,
        unit: 'content',
      });
    }

    if (metrics.page.averageLikes !== null) {
      results.push({
        metricKey: 'page_average_likes',
        value: metrics.page.averageLikes,
        unit: 'like',
      });
    }

    if (metrics.page.averageComments !== null) {
      results.push({
        metricKey: 'page_average_comments',
        value: metrics.page.averageComments,
        unit: 'comment',
      });
    }

    return results;
  }
}
