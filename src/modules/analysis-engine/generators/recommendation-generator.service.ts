import { Injectable } from '@nestjs/common';

import { AnalysisData } from '../interfaces/analysis-data.interface';
import { CalculatedMetrics } from '../interfaces/calculated-metrics.interface';
import { ContentPerformanceAnalysis } from '../interfaces/content-performance.interface';

import { RecommendationCategory } from 'src/modules/recommendation/enums/recommendation-category.enum';
import { RecommendationPriority } from 'src/modules/recommendation/enums/recommendation-priority.enum';
import { CreateRecommendationDto } from 'src/modules/recommendation/dto/create-recommendation.dto';

@Injectable()
export class RecommendationGeneratorService {
  generate(
    analysisData: AnalysisData,
    metrics: CalculatedMetrics,
    performance: ContentPerformanceAnalysis,
  ): CreateRecommendationDto[] {
    const recommendations: CreateRecommendationDto[] = [];

    this.recommendPublishingConsistency(analysisData, recommendations);
    this.recommendEngagementImprovement(metrics, recommendations);
    this.recommendContentFormat(analysisData, recommendations);
    this.recommendContentOptimization(performance, recommendations);
    this.recommendDataCompletion(metrics, recommendations);
    this.recommendContentVolume(analysisData, recommendations);

    return recommendations;
  }

  private recommendPublishingConsistency(
    analysisData: AnalysisData,
    recommendations: CreateRecommendationDto[],
  ): void {
    const total = analysisData.contents.length;

    if (total < 4) {
      recommendations.push({
        title: 'ایجاد برنامه منظم انتشار محتوا',
        description:
          'برای شروع، یک برنامه انتشار قابل اجرا تنظیم کنید و تلاش کنید در طول هفته به‌صورت منظم محتوا منتشر کنید. استمرار در انتشار به شما کمک می‌کند عملکرد موضوعات و قالب‌های مختلف را بهتر مقایسه کنید.',
        category: RecommendationCategory.CONSISTENCY,
        priority: RecommendationPriority.HIGH,
      });
    }
  }

  private recommendEngagementImprovement(
    metrics: CalculatedMetrics,
    recommendations: CreateRecommendationDto[],
  ): void {
    const rate = metrics.engagement.rate;

    if (rate === null || metrics.content.measured === 0) {
      return;
    }

    if (rate < 2) {
      recommendations.push({
        title: 'تقویت تعامل مخاطبان با محتوا',
        description:
          'در محتواهای بعدی از سؤال‌های مرتبط، دعوت به بیان تجربه و درخواست نظر استفاده کنید. همچنین موضوعاتی را انتخاب کنید که مخاطب دلیلی برای ذخیره یا ارسال آن‌ها داشته باشد.',
        category: RecommendationCategory.ENGAGEMENT,
        priority: RecommendationPriority.HIGH,
      });
    } else if (rate < 5) {
      recommendations.push({
        title: 'بهینه‌سازی فرصت‌های تعامل',
        description:
          'در پایان محتوا یک دعوت مشخص به تعامل قرار دهید. به‌جای درخواست‌های عمومی، از مخاطب بخواهید به یک سؤال مشخص پاسخ دهد یا تجربه‌ای مرتبط را به اشتراک بگذارد.',
        category: RecommendationCategory.ENGAGEMENT,
        priority: RecommendationPriority.MEDIUM,
      });
    }
  }

  private recommendContentFormat(
    analysisData: AnalysisData,
    recommendations: CreateRecommendationDto[],
  ): void {
    const posts = analysisData.contents.filter(
      (item) => item.content.contentType === 'post' && item.metricSnapshot,
    );

    const reels = analysisData.contents.filter(
      (item) => item.content.contentType === 'reel' && item.metricSnapshot,
    );

    if (posts.length === 0 || reels.length === 0) {
      return;
    }

    const postAverageViews =
      posts.reduce((sum, item) => sum + item.metricSnapshot!.views, 0) /
      posts.length;

    const reelAverageViews =
      reels.reduce((sum, item) => sum + item.metricSnapshot!.views, 0) /
      reels.length;

    if (reelAverageViews > postAverageViews * 1.2) {
      recommendations.push({
        title: 'توسعه محتوای ویدیویی',
        description:
          'با توجه به میانگین بازدید بالاتر ریلزها، چند ایده ویدیویی جدید در همین حوزه آزمایش کنید. موضوع، شروع و ساختار ریلزهای موفق را بررسی کنید و نتایج را با محتواهای قبلی مقایسه کنید.',
        category: RecommendationCategory.CONTENT,
        priority: RecommendationPriority.MEDIUM,
      });
    } else if (postAverageViews > reelAverageViews * 1.2) {
      recommendations.push({
        title: 'توسعه پست‌های موفق',
        description:
          'با توجه به میانگین بازدید بالاتر پست‌ها، موضوعات و ساختار پست‌های موفق را شناسایی کنید و چند محتوای جدید با همان الگو اما موضوعات متفاوت تولید کنید.',
        category: RecommendationCategory.CONTENT,
        priority: RecommendationPriority.MEDIUM,
      });
    }
  }

  private recommendContentOptimization(
    performance: ContentPerformanceAnalysis,
    recommendations: CreateRecommendationDto[],
  ): void {
    if (performance.measured < 2) {
      return;
    }

    const lowContents = performance.contents.filter(
      (item) => item.performance.level === 'low',
    );

    if (lowContents.length === 0) {
      return;
    }

    recommendations.push({
      title: 'بازبینی محتوای کم‌بازده',
      description: `${lowContents.length} محتوا در مقایسه با میانگین بازدید و تعامل عملکرد پایین‌تری داشته‌اند. موضوع، شروع محتوا، نحوه ارائه و تناسب آن‌ها با مخاطبان را بررسی کنید و از تکرار الگوهای ناموفق خودداری کنید.`,
      category: RecommendationCategory.CONTENT,
      priority: RecommendationPriority.MEDIUM,
    });
  }

  private recommendDataCompletion(
    metrics: CalculatedMetrics,
    recommendations: CreateRecommendationDto[],
  ): void {
    const { total, withoutMetrics } = metrics.content;

    if (total === 0 || withoutMetrics === 0) {
      return;
    }

    recommendations.push({
      title: 'تکمیل اطلاعات آماری محتواها',
      description: `${withoutMetrics} محتوا هنوز اطلاعات آماری معتبر ندارند. آمار بازدید، لایک، کامنت، اشتراک‌گذاری و ذخیره این محتواها را ثبت کنید تا تحلیل عملکرد کامل‌تر شود.`,
      category: RecommendationCategory.GROWTH,
      priority:
        withoutMetrics / total >= 0.5
          ? RecommendationPriority.HIGH
          : RecommendationPriority.MEDIUM,
    });
  }

  private recommendContentVolume(
    analysisData: AnalysisData,
    recommendations: CreateRecommendationDto[],
  ): void {
    if (analysisData.contents.length === 0) {
      recommendations.push({
        title: 'شروع فعالیت محتوایی',
        description:
          'برای ایجاد داده اولیه و شناخت بهتر عملکرد صفحه، با چند محتوای هدفمند و متناسب با حوزه فعالیت خود شروع کنید. ابتدا روی استمرار و کیفیت تمرکز کنید.',
        category: RecommendationCategory.CONTENT,
        priority: RecommendationPriority.CRITICAL,
      });
    }
  }
}
