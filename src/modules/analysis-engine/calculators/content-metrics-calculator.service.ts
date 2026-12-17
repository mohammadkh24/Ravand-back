import { Injectable } from '@nestjs/common';

import { AnalysisData } from '../interfaces/analysis-data.interface';
import {
  CalculatedMetrics,
  GrowthMetric,
} from '../interfaces/calculated-metrics.interface';

import { ContentType } from 'src/modules/content-item/enums/content-type.enum';

import { PageSnapshot } from 'src/modules/page-snapshot/entities/page-snapshot.entity';

@Injectable()
export class ContentMetricsCalculatorService {
  calculate(analysisData: AnalysisData): CalculatedMetrics {
    const { contents, pageSnapshots } = analysisData;

    const latestPageSnapshot = pageSnapshots[0] ?? null;
    const previousPageSnapshot = pageSnapshots[1] ?? null;

    const measuredContents = contents.filter(
      (item) => item.metricSnapshot !== null,
    );

    const totals = measuredContents.reduce(
      (result, item) => {
        const snapshot = item.metricSnapshot!;

        result.views += snapshot.views;
        result.likes += snapshot.likes;
        result.comments += snapshot.comments;
        result.shares += snapshot.shares;
        result.saves += snapshot.saves;

        return result;
      },
      {
        views: 0,
        likes: 0,
        comments: 0,
        shares: 0,
        saves: 0,
      },
    );

    const interactions =
      totals.likes + totals.comments + totals.shares + totals.saves;

    const measuredCount = measuredContents.length;

    const averages = {
      views: this.calculateAverage(totals.views, measuredCount),
      likes: this.calculateAverage(totals.likes, measuredCount),
      comments: this.calculateAverage(totals.comments, measuredCount),
      shares: this.calculateAverage(totals.shares, measuredCount),
      saves: this.calculateAverage(totals.saves, measuredCount),
      interactions: this.calculateAverage(interactions, measuredCount),
    };

    const engagementRate =
      totals.views > 0 ? this.round((interactions / totals.views) * 100) : null;

    return {
      content: {
        total: contents.length,
        measured: measuredCount,
        withoutMetrics: contents.length - measuredCount,
        posts: contents.filter(
          (item) => item.content.contentType === ContentType.POST,
        ).length,
        reels: contents.filter(
          (item) => item.content.contentType === ContentType.REEL,
        ).length,
      },

      totals: {
        ...totals,
        interactions,
      },

      averages,

      engagement: {
        rate: engagementRate,
      },

      page: {
        followersCount: latestPageSnapshot?.followersCount ?? null,
        followingCount: latestPageSnapshot?.followingCount ?? null,
        postsCount: latestPageSnapshot?.postsCount ?? null,
        averageLikes: latestPageSnapshot?.averageLikes ?? null,
        averageComments: latestPageSnapshot?.averageComments ?? null,
      },

      growth: {
        followers: this.calculateGrowth(
          latestPageSnapshot?.followersCount ?? null,
          previousPageSnapshot?.followersCount ?? null,
        ),

        following: this.calculateGrowth(
          latestPageSnapshot?.followingCount ?? null,
          previousPageSnapshot?.followingCount ?? null,
        ),

        posts: this.calculateGrowth(
          latestPageSnapshot?.postsCount ?? null,
          previousPageSnapshot?.postsCount ?? null,
        ),

        averageLikes: this.calculateGrowth(
          latestPageSnapshot?.averageLikes ?? null,
          previousPageSnapshot?.averageLikes ?? null,
        ),

        averageComments: this.calculateGrowth(
          latestPageSnapshot?.averageComments ?? null,
          previousPageSnapshot?.averageComments ?? null,
        ),
      },
    };
  }

  private calculateGrowth(
    current: number | null,
    previous: number | null,
  ): GrowthMetric {
    if (current === null) {
      return {
        current: null,
        previous,
        change: null,
        changeRate: null,
      };
    }

    if (previous === null) {
      return {
        current,
        previous: null,
        change: null,
        changeRate: null,
      };
    }

    const change = current - previous;

    const changeRate =
      previous !== 0 ? this.round((change / previous) * 100) : null;

    return {
      current,
      previous,
      change,
      changeRate,
    };
  }

  private calculateAverage(total: number, count: number): number {
    if (count === 0) {
      return 0;
    }

    return this.round(total / count);
  }

  private round(value: number): number {
    return Math.round(value * 100) / 100;
  }
}
