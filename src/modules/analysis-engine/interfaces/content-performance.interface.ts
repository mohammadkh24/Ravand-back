export enum ContentPerformanceLevel {
  HIGH = 'high',
  AVERAGE = 'average',
  LOW = 'low',
}

export interface ContentPerformance {
  contentId: string;
  title: string | null;
  contentType: string;
  publishedAt: Date;

  metrics: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    interactions: number;
    engagementRate: number | null;
  };

  performance: {
    level: ContentPerformanceLevel;
    viewsComparedToAverage: number | null;
    engagementComparedToAverage: number | null;
  };
}

export interface ContentPerformanceAnalysis {
  total: number;
  measured: number;
  highPerforming: number;
  averagePerforming: number;
  lowPerforming: number;
  contents: ContentPerformance[];
  topContent: ContentPerformance | null;
  lowContent: ContentPerformance | null;
}
