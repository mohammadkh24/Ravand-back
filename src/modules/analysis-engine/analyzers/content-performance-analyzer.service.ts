
import { Injectable } from '@nestjs/common';

import { AnalysisData } from '../interfaces/analysis-data.interface';
import { CalculatedMetrics } from '../interfaces/calculated-metrics.interface';
import {
  ContentPerformance,
  ContentPerformanceAnalysis,
  ContentPerformanceLevel,
} from '../interfaces/content-performance.interface';

@Injectable()
export class ContentPerformanceAnalyzerService {
  analyze(
    analysisData: AnalysisData,
    calculatedMetrics: CalculatedMetrics,
  ): ContentPerformanceAnalysis {
    const measuredContents = analysisData.contents.filter(
      (item) => item.metricSnapshot !== null,
    );

    const averageViews = calculatedMetrics.averages.views;
    const averageEngagement = calculatedMetrics.engagement.rate;

    const contents: ContentPerformance[] = measuredContents.map(
      ({ content, metricSnapshot }) => {
        const snapshot = metricSnapshot!;

        const interactions =
          snapshot.likes + snapshot.comments + snapshot.shares + snapshot.saves;

        const engagementRate =
          snapshot.views > 0
            ? this.round((interactions / snapshot.views) * 100)
            : null;

        const viewsComparedToAverage =
          averageViews !== null &&
          averageViews > 0
            ? this.round(
                ((snapshot.views - averageViews) / averageViews) * 100,
              )
            : null;

        const engagementComparedToAverage =
          averageEngagement !== null &&
          averageEngagement > 0 &&
          engagementRate !== null
            ? this.round(
                ((engagementRate - averageEngagement) / averageEngagement) *
                  100,
              )
            : null;

        const level = this.determinePerformanceLevel(
          snapshot.views,
          engagementRate,
          averageViews,
          averageEngagement,
        );

        return {
          contentId: content.id,
          title: content.title,
          contentType: content.contentType,
          publishedAt: content.publishedAt,

          metrics: {
            views: snapshot.views,
            likes: snapshot.likes,
            comments: snapshot.comments,
            shares: snapshot.shares,
            saves: snapshot.saves,
            interactions,
            engagementRate,
          },

          performance: {
            level,
            viewsComparedToAverage,
            engagementComparedToAverage,
          },
        };
      },
    );

    const highPerforming = contents.filter(
      (item) => item.performance.level === ContentPerformanceLevel.HIGH,
    ).length;

    const lowPerforming = contents.filter(
      (item) => item.performance.level === ContentPerformanceLevel.LOW,
    ).length;

    const averagePerforming = contents.filter(
      (item) => item.performance.level === ContentPerformanceLevel.AVERAGE,
    ).length;

    const rankedContents = [...contents].sort(
      (a, b) => this.getPerformanceScore(b) - this.getPerformanceScore(a),
    );

    return {
      total: analysisData.contents.length,
      measured: contents.length,
      highPerforming,
      averagePerforming,
      lowPerforming,
      contents: rankedContents,
      topContent: rankedContents[0] ?? null,
      lowContent:
        rankedContents.length > 1
          ? rankedContents[rankedContents.length - 1]
          : null,
    };
  }

  private determinePerformanceLevel(
    views: number,
    engagementRate: number | null,
    averageViews: number | null,
    averageEngagement: number | null,
  ): ContentPerformanceLevel {
    if (
      averageViews === null ||
      averageViews <= 0 ||
      averageEngagement === null ||
      averageEngagement <= 0 ||
      engagementRate === null
    ) {
      return ContentPerformanceLevel.AVERAGE;
    }

    const aboveAverageViews = views > averageViews;
    const aboveAverageEngagement = engagementRate > averageEngagement;

    const belowAverageViews = views < averageViews;
    const belowAverageEngagement = engagementRate < averageEngagement;

    if (aboveAverageViews && aboveAverageEngagement) {
      return ContentPerformanceLevel.HIGH;
    }

    if (belowAverageViews && belowAverageEngagement) {
      return ContentPerformanceLevel.LOW;
    }

    return ContentPerformanceLevel.AVERAGE;
  }

  private getPerformanceScore(content: ContentPerformance): number {
    const views = content.metrics.views;
    const engagementRate = content.metrics.engagementRate ?? 0;

    return views * engagementRate;
  }

  private round(value: number): number {
    return Math.round(value * 100) / 100;
  }
}
