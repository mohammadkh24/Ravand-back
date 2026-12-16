import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from '../user/entities/user.entity';
import { CreatorProfile } from '../creator-profile/entities/creator-profile.entity';
import { SocialPage } from '../social-page/entities/social-page.entity';
import { PageSnapshot } from '../page-snapshot/entities/page-snapshot.entity';
import { ContentItem } from '../content-item/entities/content-item.entity';
import { ContentMetricSnapshot } from '../content-metric-snapshot/entities/content-metric-snapshot.entity';
import { AnalysisRun } from '../analysis-run/entities/analysis-run.entity';
import { MetricResult } from '../metric-result/entities/metric-result.entity';
import { Insight } from '../insight/entities/insight.entity';
import { Recommendation } from '../recommendation/entities/recommendation.entity';
import { RecommendationFeedback } from '../recommendation-feedback/entities/recommendation-feedback.entity';

import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      CreatorProfile,
      SocialPage,
      PageSnapshot,
      ContentItem,
      ContentMetricSnapshot,
      AnalysisRun,
      MetricResult,
      Insight,
      Recommendation,
      RecommendationFeedback,
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
