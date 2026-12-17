import {
    Injectable,
    NotFoundException,
    BadRequestException,
  } from '@nestjs/common';
  import { InjectRepository } from '@nestjs/typeorm';
  import { Repository } from 'typeorm';
  
  import { AnalysisRun } from 'src/modules/analysis-run/entities/analysis-run.entity';
  import { AnalysisStatus } from 'src/modules/analysis-run/enums/analysis-status.enum';
  import { ContentItem } from 'src/modules/content-item/entities/content-item.entity';
  import { ContentMetricSnapshot } from 'src/modules/content-metric-snapshot/entities/content-metric-snapshot.entity';
  import { PageSnapshot } from 'src/modules/page-snapshot/entities/page-snapshot.entity';
  
  import { AnalysisData } from '../interfaces/analysis-data.interface';
  
  @Injectable()
  export class AnalysisDataCollectorService {
    private readonly ANALYSIS_PERIOD_DAYS = 30;
  
    constructor(
      @InjectRepository(AnalysisRun)
      private readonly analysisRunRepository: Repository<AnalysisRun>,
  
      @InjectRepository(ContentItem)
      private readonly contentItemRepository: Repository<ContentItem>,
  
      @InjectRepository(ContentMetricSnapshot)
      private readonly contentMetricSnapshotRepository: Repository<ContentMetricSnapshot>,
  
      @InjectRepository(PageSnapshot)
      private readonly pageSnapshotRepository: Repository<PageSnapshot>,
    ) {}
  
    async collect(userId: string, analysisRunId: string): Promise<AnalysisData> {
      const analysisRun = await this.analysisRunRepository.findOne({
        where: {
          id: analysisRunId,
          socialPage: {
            user: { id: userId },
          },
        },
        relations: {
          socialPage: {
            user: true,
          },
        },
      });
  
      if (!analysisRun) {
        throw new NotFoundException('اجرای تحلیل موردنظر یافت نشد.');
      }
  
      if (analysisRun.status !== AnalysisStatus.RUNNING) {
        throw new BadRequestException(
          'جمع‌آوری داده فقط برای تحلیل در حال اجرا امکان‌پذیر است.',
        );
      }
  
      const endDate = new Date();
      const startDate = new Date(endDate);
  
      startDate.setDate(startDate.getDate() - this.ANALYSIS_PERIOD_DAYS);
  
      const socialPageId = analysisRun.socialPage.id;
  
      const [contents, pageSnapshots] = await Promise.all([
        this.collectContents(socialPageId, startDate, endDate),
        this.collectPageSnapshots(socialPageId, startDate, endDate),
      ]);
  
      const contentIds = contents.map((content) => content.id);
  
      const metricSnapshots = contentIds.length
        ? await this.collectLatestContentSnapshots(
            contentIds,
            startDate,
            endDate,
          )
        : [];
  
      const snapshotMap = new Map(
        metricSnapshots.map((snapshot) => [snapshot.contentItem.id, snapshot]),
      );
  
      return {
        analysisRun,
        socialPage: analysisRun.socialPage,
        period: {
          startDate,
          endDate,
        },
        pageSnapshots,
        contents: contents.map((content) => ({
          content,
          metricSnapshot: snapshotMap.get(content.id) ?? null,
        })),
      };
    }
  
    private async collectContents(
      socialPageId: string,
      startDate: Date,
      endDate: Date,
    ): Promise<ContentItem[]> {
      return this.contentItemRepository
        .createQueryBuilder('content')
        .where('content.social_page_id = :socialPageId', {
          socialPageId,
        })
        .andWhere('content.published_at >= :startDate', {
          startDate,
        })
        .andWhere('content.published_at <= :endDate', {
          endDate,
        })
        .orderBy('content.published_at', 'DESC')
        .getMany();
    }
  
    private async collectLatestContentSnapshots(
      contentIds: string[],
      startDate: Date,
      endDate: Date,
    ): Promise<ContentMetricSnapshot[]> {
      return this.contentMetricSnapshotRepository
        .createQueryBuilder('snapshot')
        .innerJoinAndSelect('snapshot.contentItem', 'content')
        .distinctOn(['snapshot.content_item_id'])
        .where('snapshot.content_item_id IN (:...contentIds)', {
          contentIds,
        })
        .andWhere('snapshot.recorded_at >= :startDate', {
          startDate,
        })
        .andWhere('snapshot.recorded_at <= :endDate', {
          endDate,
        })
        .orderBy('snapshot.content_item_id', 'ASC')
        .addOrderBy('snapshot.recorded_at', 'DESC')
        .addOrderBy('snapshot.created_at', 'DESC')
        .getMany();
    }
  
    private async collectPageSnapshots(
      socialPageId: string,
      startDate: Date,
      endDate: Date,
    ): Promise<PageSnapshot[]> {
      return this.pageSnapshotRepository
        .createQueryBuilder('snapshot')
        .where('snapshot.social_page_id = :socialPageId', {
          socialPageId,
        })
        .andWhere('snapshot.created_at >= :startDate', {
          startDate,
        })
        .andWhere('snapshot.created_at <= :endDate', {
          endDate,
        })
        .orderBy('snapshot.created_at', 'DESC')
        .take(2)
        .getMany();
    }
  }