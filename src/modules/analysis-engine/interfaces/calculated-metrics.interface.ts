export interface CalculatedMetrics {
  content: {
    total: number;
    measured: number;
    withoutMetrics: number;
    posts: number;
    reels: number;
  };

  totals: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    interactions: number;
  };

  averages: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    interactions: number;
  };

  engagement: {
    rate: number | null;
  };

  page: {
    followersCount: number | null;
    followingCount: number | null;
    postsCount: number | null;
    averageLikes: number | null;
    averageComments: number | null;
  };
}
