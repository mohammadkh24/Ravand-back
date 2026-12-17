import { Injectable } from '@nestjs/common';

import { AnalysisData } from '../interfaces/analysis-data.interface';
import { CalculatedMetrics } from '../interfaces/calculated-metrics.interface';
import {
  ContentPerformanceAnalysis,
  ContentPerformanceLevel,
} from '../interfaces/content-performance.interface';

import { InsightCategory } from 'src/modules/insight/enums/insight-category.enum';
import { InsightSeverity } from 'src/modules/insight/enums/insight-severity.enum';
import { CreateInsightDto } from 'src/modules/insight/dto/create-insight.dto';

@Injectable()
export class InsightGeneratorService {
  private readonly FOLLOWER_GROWTH_THRESHOLD = 5;
  private readonly ENGAGEMENT_GROWTH_THRESHOLD = 10;

  generate(
    analysisData: AnalysisData,
    metrics: CalculatedMetrics,
    performance: ContentPerformanceAnalysis,
  ): CreateInsightDto[] {
    const insights: CreateInsightDto[] = [];

    this.analyzePublishingActivity(analysisData, insights);
    this.analyzeEngagement(metrics, insights);
    this.analyzeContentPerformance(performance, insights);
    this.analyzeContentTypes(analysisData, insights);
    this.analyzeDataCompleteness(metrics, insights);
    this.analyzePageMetrics(metrics, insights);
    this.analyzePageGrowth(metrics, insights);

    return insights;
  }

  private analyzePublishingActivity(
    analysisData: AnalysisData,
    insights: CreateInsightDto[],
  ): void {
    const total = analysisData.contents.length;

    if (total === 0) {
      insights.push({
        title: 'عدم انتشار محتوا در بازه تحلیل',
        description:
          'در ۳۰ روز گذشته محتوایی برای این صفحه ثبت نشده است. انتشار منظم محتوا می‌تواند فرصت بیشتری برای بررسی عملکرد و شناخت مخاطبان فراهم کند.',
        category: InsightCategory.CONSISTENCY,
        severity: InsightSeverity.HIGH,
      });

      return;
    }

    if (total < 4) {
      insights.push({
        title: 'فعالیت محتوایی محدود',
        description: `در بازه ۳۰ روزه فقط ${total} محتوا ثبت شده است. افزایش تدریجی و منظم انتشار محتوا می‌تواند داده بیشتری برای ارزیابی مسیر رشد فراهم کند.`,
        category: InsightCategory.CONSISTENCY,
        severity: InsightSeverity.MEDIUM,
      });
    } else if (total >= 12) {
      insights.push({
        title: 'فعالیت محتوایی مستمر',
        description: `در بازه تحلیل ${total} محتوا منتشر شده است. این حجم از فعالیت فرصت مناسبی برای مقایسه عملکرد محتواها فراهم می‌کند.`,
        category: InsightCategory.CONSISTENCY,
        severity: InsightSeverity.LOW,
      });
    }
  }

  private analyzeEngagement(
    metrics: CalculatedMetrics,
    insights: CreateInsightDto[],
  ): void {
    const rate = metrics.engagement.rate;

    if (rate === null || metrics.content.measured === 0) {
      return;
    }

    if (rate >= 10) {
      insights.push({
        title: 'نرخ تعامل بالا',
        description: `نرخ تعامل محتوای دارای آمار در بازه تحلیل ${rate} درصد بوده است. این مقدار نشان‌دهنده واکنش قابل توجه مخاطبان نسبت به بازدیدهای ثبت‌شده است.`,
        category: InsightCategory.ENGAGEMENT,
        severity: InsightSeverity.LOW,
      });
    } else if (rate < 2) {
      insights.push({
        title: 'نرخ تعامل پایین',
        description: `نرخ تعامل محتوای دارای آمار ${rate} درصد است. بررسی موضوع محتواها، دعوت به تعامل و تناسب محتوا با مخاطبان می‌تواند به شناسایی علت این وضعیت کمک کند.`,
        category: InsightCategory.ENGAGEMENT,
        severity: InsightSeverity.HIGH,
      });
    }
  }

  private analyzeContentPerformance(
    performance: ContentPerformanceAnalysis,
    insights: CreateInsightDto[],
  ): void {
    if (performance.measured < 2) {
      return;
    }

    const topContent = performance.topContent;
    const lowContent = performance.lowContent;

    if (
      topContent &&
      topContent.performance.level === ContentPerformanceLevel.HIGH
    ) {
      insights.push({
        title: 'شناسایی محتوای پربازده',
        description: `محتوای ${topContent.contentType === 'reel' ? 'ریلز' : 'پست'} با شناسه ${topContent.contentId} در رتبه بالایی از نظر ترکیب بازدید و تعامل قرار گرفته است. بررسی موضوع و ساختار آن می‌تواند برای برنامه‌ریزی محتوای بعدی مفید باشد.`,
        category: InsightCategory.CONTENT,
        severity: InsightSeverity.LOW,
      });
    }

    if (
      lowContent &&
      lowContent.performance.level === ContentPerformanceLevel.LOW
    ) {
      insights.push({
        title: 'شناسایی محتوای کم‌بازده',
        description: `محتوای ${lowContent.contentType === 'reel' ? 'ریلز' : 'پست'} با شناسه ${lowContent.contentId} نسبت به میانگین محتواها عملکرد پایین‌تری داشته است. بررسی موضوع، قالب و نحوه ارائه آن پیشنهاد می‌شود.`,
        category: InsightCategory.CONTENT,
        severity: InsightSeverity.MEDIUM,
      });
    }
  }

  private analyzeContentTypes(
    analysisData: AnalysisData,
    insights: CreateInsightDto[],
  ): void {
    const postContents = analysisData.contents.filter(
      (item) => item.content.contentType === 'post' && item.metricSnapshot,
    );

    const reelContents = analysisData.contents.filter(
      (item) => item.content.contentType === 'reel' && item.metricSnapshot,
    );

    if (postContents.length === 0 || reelContents.length === 0) {
      return;
    }

    const postAverageViews =
      postContents.reduce((sum, item) => sum + item.metricSnapshot!.views, 0) /
      postContents.length;

    const reelAverageViews =
      reelContents.reduce((sum, item) => sum + item.metricSnapshot!.views, 0) /
      reelContents.length;

    if (reelAverageViews > postAverageViews * 1.2) {
      insights.push({
        title: 'عملکرد بهتر ریلز در بازدید',
        description: `میانگین بازدید ریلزها (${Math.round(reelAverageViews)}) حداقل ۲۰ درصد بیشتر از پست‌ها (${Math.round(postAverageViews)}) بوده است. بررسی ظرفیت این قالب برای برنامه محتوایی می‌تواند مفید باشد.`,
        category: InsightCategory.CONTENT,
        severity: InsightSeverity.LOW,
      });
    } else if (postAverageViews > reelAverageViews * 1.2) {
      insights.push({
        title: 'عملکرد بهتر پست‌ها در بازدید',
        description: `میانگین بازدید پست‌ها (${Math.round(postAverageViews)}) حداقل ۲۰ درصد بیشتر از ریلزها (${Math.round(reelAverageViews)}) بوده است. بهتر است موضوع و ساختار پست‌های موفق بیشتر بررسی شود.`,
        category: InsightCategory.CONTENT,
        severity: InsightSeverity.LOW,
      });
    }
  }

  private analyzeDataCompleteness(
    metrics: CalculatedMetrics,
    insights: CreateInsightDto[],
  ): void {
    const { total, withoutMetrics } = metrics.content;

    if (total === 0 || withoutMetrics === 0) {
      return;
    }

    const missingPercentage = Math.round((withoutMetrics / total) * 100);

    insights.push({
      title: 'ناقص بودن داده‌های آماری',
      description: `${withoutMetrics} محتوا از ${total} محتوای ثبت‌شده فاقد آمار معتبر هستند (${missingPercentage} درصد). ثبت آمار این محتواها می‌تواند دقت تحلیل‌های آینده را افزایش دهد.`,
      category: InsightCategory.GROWTH,
      severity:
        missingPercentage >= 50 ? InsightSeverity.HIGH : InsightSeverity.MEDIUM,
    });
  }

  private analyzePageMetrics(
    metrics: CalculatedMetrics,
    insights: CreateInsightDto[],
  ): void {
    const followers = metrics.page.followersCount;

    if (followers === null) {
      return;
    }

    if (followers === 0) {
      insights.push({
        title: 'اطلاعات دنبال‌کنندگان ثبت نشده است',
        description:
          'تعداد دنبال‌کنندگان صفحه صفر ثبت شده است. اطلاعات صفحه را بررسی کنید تا تحلیل‌های مرتبط با رشد مخاطبان دقیق‌تر باشند.',
        category: InsightCategory.AUDIENCE,
        severity: InsightSeverity.MEDIUM,
      });
    }
  }

  private analyzePageGrowth(
    metrics: CalculatedMetrics,
    insights: CreateInsightDto[],
  ): void {
    this.analyzeFollowerGrowth(metrics, insights);
    this.analyzePostsGrowth(metrics, insights);
    this.analyzeAverageLikesGrowth(metrics, insights);
    this.analyzeAverageCommentsGrowth(metrics, insights);
  }

  private analyzeFollowerGrowth(
    metrics: CalculatedMetrics,
    insights: CreateInsightDto[],
  ): void {
    const growth = metrics.growth.followers;

    if (growth.change === null) {
      return;
    }

    if (growth.change > 0) {
      if (
        growth.changeRate !== null &&
        growth.changeRate >= this.FOLLOWER_GROWTH_THRESHOLD
      ) {
        insights.push({
          title: 'رشد قابل توجه دنبال‌کنندگان',
          description: `تعداد دنبال‌کنندگان صفحه از ${growth.previous} به ${growth.current} رسیده است. این تغییر نشان‌دهنده افزایش ${growth.change} دنبال‌کننده (${growth.changeRate} درصد) نسبت به Snapshot قبلی است.`,
          category: InsightCategory.AUDIENCE,
          severity: InsightSeverity.LOW,
        });
      }
    } else if (
      growth.change < 0 &&
      growth.changeRate !== null &&
      growth.changeRate <= -this.FOLLOWER_GROWTH_THRESHOLD
    ) {
      insights.push({
        title: 'کاهش دنبال‌کنندگان صفحه',
        description: `تعداد دنبال‌کنندگان صفحه از ${growth.previous} به ${growth.current} کاهش یافته است. این تغییر معادل ${Math.abs(growth.change)} دنبال‌کننده (${Math.abs(growth.changeRate)} درصد) است. بررسی تغییرات اخیر محتوا و تعامل مخاطبان می‌تواند به شناسایی علت کمک کند.`,
        category: InsightCategory.AUDIENCE,
        severity: InsightSeverity.HIGH,
      });
    }
  }

  private analyzePostsGrowth(
    metrics: CalculatedMetrics,
    insights: CreateInsightDto[],
  ): void {
    const growth = metrics.growth.posts;

    if (growth.change === null || growth.change === 0) {
      return;
    }

    if (growth.change > 0) {
      insights.push({
        title: 'افزایش تعداد محتوای منتشرشده',
        description: `تعداد کل پست‌های صفحه از ${growth.previous} به ${growth.current} رسیده و ${growth.change} مورد افزایش داشته است. این تغییر نشان‌دهنده افزایش فعالیت انتشار محتوا در مقایسه با Snapshot قبلی است.`,
        category: InsightCategory.CONSISTENCY,
        severity: InsightSeverity.LOW,
      });
    } else {
      insights.push({
        title: 'کاهش تعداد محتوای صفحه',
        description: `تعداد کل پست‌های ثبت‌شده صفحه از ${growth.previous} به ${growth.current} کاهش یافته است. بهتر است اطلاعات ثبت‌شده صفحه بررسی شود؛ زیرا تعداد کل پست‌ها معمولاً نباید کاهش پیدا کند مگر اینکه محتوایی حذف شده باشد.`,
        category: InsightCategory.CONSISTENCY,
        severity: InsightSeverity.MEDIUM,
      });
    }
  }

  private analyzeAverageLikesGrowth(
    metrics: CalculatedMetrics,
    insights: CreateInsightDto[],
  ): void {
    const growth = metrics.growth.averageLikes;

    if (
      growth.change === null ||
      growth.changeRate === null ||
      Math.abs(growth.changeRate) < this.ENGAGEMENT_GROWTH_THRESHOLD
    ) {
      return;
    }

    if (growth.change > 0) {
      insights.push({
        title: 'افزایش میانگین لایک صفحه',
        description: `میانگین لایک صفحه از ${growth.previous} به ${growth.current} رسیده است. این مقدار ${growth.change} واحد (${growth.changeRate} درصد) افزایش داشته است.`,
        category: InsightCategory.ENGAGEMENT,
        severity: InsightSeverity.LOW,
      });
    } else {
      insights.push({
        title: 'کاهش میانگین لایک صفحه',
        description: `میانگین لایک صفحه از ${growth.previous} به ${growth.current} کاهش یافته است. این مقدار ${Math.abs(growth.change)} واحد (${Math.abs(growth.changeRate)} درصد) افت داشته است.`,
        category: InsightCategory.ENGAGEMENT,
        severity: InsightSeverity.MEDIUM,
      });
    }
  }

  private analyzeAverageCommentsGrowth(
    metrics: CalculatedMetrics,
    insights: CreateInsightDto[],
  ): void {
    const growth = metrics.growth.averageComments;

    if (
      growth.change === null ||
      growth.changeRate === null ||
      Math.abs(growth.changeRate) < this.ENGAGEMENT_GROWTH_THRESHOLD
    ) {
      return;
    }

    if (growth.change > 0) {
      insights.push({
        title: 'افزایش میانگین کامنت صفحه',
        description: `میانگین کامنت صفحه از ${growth.previous} به ${growth.current} رسیده است. این مقدار ${growth.change} واحد (${growth.changeRate} درصد) افزایش داشته است.`,
        category: InsightCategory.ENGAGEMENT,
        severity: InsightSeverity.LOW,
      });
    } else {
      insights.push({
        title: 'کاهش میانگین کامنت صفحه',
        description: `میانگین کامنت صفحه از ${growth.previous} به ${growth.current} کاهش یافته است. این مقدار ${Math.abs(growth.change)} واحد (${Math.abs(growth.changeRate)} درصد) افت داشته است.`,
        category: InsightCategory.ENGAGEMENT,
        severity: InsightSeverity.MEDIUM,
      });
    }
  }
}
