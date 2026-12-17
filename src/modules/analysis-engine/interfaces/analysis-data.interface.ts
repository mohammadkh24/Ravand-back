import { AnalysisRun } from 'src/modules/analysis-run/entities/analysis-run.entity';
import { SocialPage } from 'src/modules/social-page/entities/social-page.entity';
import { PageSnapshot } from 'src/modules/page-snapshot/entities/page-snapshot.entity';
import { ContentItem } from 'src/modules/content-item/entities/content-item.entity';
import { ContentMetricSnapshot } from 'src/modules/content-metric-snapshot/entities/content-metric-snapshot.entity';

export interface AnalysisContentData {
  content: ContentItem;
  metricSnapshot: ContentMetricSnapshot | null;
}

export interface AnalysisData {
  analysisRun: AnalysisRun;
  socialPage: SocialPage;
  period: {
    startDate: Date;
    endDate: Date;
  };
  pageSnapshot: PageSnapshot | null;
  contents: AnalysisContentData[];
}
