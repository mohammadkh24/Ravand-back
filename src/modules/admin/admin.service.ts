import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { adminMessages } from 'src/common/enums/messages.enum';
import { User } from '../user/entities/user.entity';
import { CreatorProfile } from '../creator-profile/entities/creator-profile.entity';
import { SocialPage } from '../social-page/entities/social-page.entity';
import { PageSnapshot } from '../page-snapshot/entities/page-snapshot.entity';
import { ContentItem } from '../content-item/entities/content-item.entity';
import { ContentMetricSnapshot } from '../content-metric-snapshot/entities/content-metric-snapshot.entity';
import { AnalysisRun } from '../analysis-run/entities/analysis-run.entity';
import { AnalysisStatus } from '../analysis-run/enums/analysis-status.enum';
import { MetricResult } from '../metric-result/entities/metric-result.entity';
import { Insight } from '../insight/entities/insight.entity';
import { Recommendation } from '../recommendation/entities/recommendation.entity';
import { RecommendationFeedback } from '../recommendation-feedback/entities/recommendation-feedback.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(CreatorProfile)
    private readonly creatorProfileRepository: Repository<CreatorProfile>,

    @InjectRepository(SocialPage)
    private readonly socialPageRepository: Repository<SocialPage>,

    @InjectRepository(PageSnapshot)
    private readonly pageSnapshotRepository: Repository<PageSnapshot>,

    @InjectRepository(ContentItem)
    private readonly contentItemRepository: Repository<ContentItem>,

    @InjectRepository(ContentMetricSnapshot)
    private readonly contentMetricSnapshotRepository: Repository<ContentMetricSnapshot>,

    @InjectRepository(AnalysisRun)
    private readonly analysisRunRepository: Repository<AnalysisRun>,

    @InjectRepository(MetricResult)
    private readonly metricResultRepository: Repository<MetricResult>,

    @InjectRepository(Insight)
    private readonly insightRepository: Repository<Insight>,

    @InjectRepository(Recommendation)
    private readonly recommendationRepository: Repository<Recommendation>,

    @InjectRepository(RecommendationFeedback)
    private readonly recommendationFeedbackRepository: Repository<RecommendationFeedback>,
  ) {}

  async getDashboardOverview() {
    const [
      totalUsers,
      totalCreatorProfiles,
      totalSocialPages,
      totalPageSnapshots,
      totalContentItems,
      totalContentMetricSnapshots,
      totalAnalysisRuns,
      completedAnalysisRuns,
      failedAnalysisRuns,
      totalMetricResults,
      totalInsights,
      totalRecommendations,
      totalRecommendationFeedbacks,
    ] = await Promise.all([
      this.userRepository.count(),
      this.creatorProfileRepository.count(),
      this.socialPageRepository.count(),
      this.pageSnapshotRepository.count(),
      this.contentItemRepository.count(),
      this.contentMetricSnapshotRepository.count(),
      this.analysisRunRepository.count(),
      this.analysisRunRepository.count({
        where: { status: AnalysisStatus.COMPLETED },
      }),
      this.analysisRunRepository.count({
        where: { status: AnalysisStatus.FAILED },
      }),
      this.metricResultRepository.count(),
      this.insightRepository.count(),
      this.recommendationRepository.count(),
      this.recommendationFeedbackRepository.count(),
    ]);

    return {
      message: adminMessages.ADMIN_DASHBOARD_OVERVIEW_FOUND,
      data: {
        users: {
          total: totalUsers,
        },
        creatorProfiles: {
          total: totalCreatorProfiles,
        },
        socialPages: {
          total: totalSocialPages,
        },
        pageSnapshots: {
          total: totalPageSnapshots,
        },
        content: {
          total: totalContentItems,
          metricSnapshots: totalContentMetricSnapshots,
        },
        analysis: {
          total: totalAnalysisRuns,
          completed: completedAnalysisRuns,
          failed: failedAnalysisRuns,
          pending: await this.analysisRunRepository.count({
            where: { status: AnalysisStatus.PENDING },
          }),
          running: await this.analysisRunRepository.count({
            where: { status: AnalysisStatus.RUNNING },
          }),
        },
        metricResults: {
          total: totalMetricResults,
        },
        insights: {
          total: totalInsights,
        },
        recommendations: {
          total: totalRecommendations,
          feedbacks: totalRecommendationFeedbacks,
        },
      },
    };
  }
}
