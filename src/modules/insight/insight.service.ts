
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';

import { insightMessages } from 'src/common/enums/messages.enum';
import { AnalysisRun } from '../analysis-run/entities/analysis-run.entity';
import { AnalysisStatus } from '../analysis-run/enums/analysis-status.enum';
import { CreateInsightDto } from './dto/create-insight.dto';
import { Insight } from './entities/insight.entity';

@Injectable()
export class InsightService {
  constructor(
    @InjectRepository(Insight)
    private readonly insightRepository: Repository<Insight>,

    @InjectRepository(AnalysisRun)
    private readonly analysisRunRepository: Repository<AnalysisRun>,
  ) {}

  async createMany(
    analysisRunId: string,
    insights: CreateInsightDto[],
    manager?: EntityManager,
  ) {
    const analysisRunRepository = manager
      ? manager.getRepository(AnalysisRun)
      : this.analysisRunRepository;

    const insightRepository = manager
      ? manager.getRepository(Insight)
      : this.insightRepository;

    const analysisRun = await analysisRunRepository.findOne({
      where: { id: analysisRunId },
    });

    if (!analysisRun) {
      throw new NotFoundException(insightMessages.ANALYSIS_RUN_NOT_FOUND);
    }

    if (analysisRun.status !== AnalysisStatus.RUNNING) {
      throw new BadRequestException(insightMessages.ANALYSIS_RUN_NOT_RUNNING);
    }

    if (!insights.length) {
      throw new BadRequestException('حداقل یک بینش تحلیلی برای ثبت لازم است.');
    }

    const insightEntities = insights.map((insight) =>
      insightRepository.create({
        ...insight,
        severity: insight.severity ?? undefined,
        analysisRun,
      }),
    );

    const savedInsights = await insightRepository.save(insightEntities);

    return {
      message: insightMessages.INSIGHTS_CREATED,
      data: savedInsights,
    };
  }

  async findAll(userId: string, analysisRunId: string) {
    const analysisRun = await this.analysisRunRepository.findOne({
      where: {
        id: analysisRunId,
        socialPage: {
          user: { id: userId },
        },
      },
    });

    if (!analysisRun) {
      throw new NotFoundException(insightMessages.ANALYSIS_RUN_NOT_FOUND);
    }

    const insights = await this.insightRepository.find({
      where: {
        analysisRun: { id: analysisRunId },
      },
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: insightMessages.INSIGHTS_FOUND,
      data: insights,
    };
  }

  async findOne(userId: string, id: string) {
    const insight = await this.insightRepository.findOne({
      where: {
        id,
        analysisRun: {
          socialPage: {
            user: { id: userId },
          },
        },
      },
      relations: {
        analysisRun: true,
      },
    });

    if (!insight) {
      throw new NotFoundException(insightMessages.INSIGHT_NOT_FOUND);
    }

    return {
      message: insightMessages.INSIGHT_FOUND,
      data: insight,
    };
  }
}
