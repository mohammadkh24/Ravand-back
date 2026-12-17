
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';

import { recommendationMessages } from 'src/common/enums/messages.enum';
import { AnalysisRun } from '../analysis-run/entities/analysis-run.entity';
import { AnalysisStatus } from '../analysis-run/enums/analysis-status.enum';
import { CreateRecommendationDto } from './dto/create-recommendation.dto';
import { Recommendation } from './entities/recommendation.entity';
import { RecommendationPriority } from './enums/recommendation-priority.enum';

@Injectable()
export class RecommendationService {
  constructor(
    @InjectRepository(Recommendation)
    private readonly recommendationRepository: Repository<Recommendation>,

    @InjectRepository(AnalysisRun)
    private readonly analysisRunRepository: Repository<AnalysisRun>,
  ) {}

  async createMany(
    analysisRunId: string,
    recommendations: CreateRecommendationDto[],
    manager?: EntityManager,
  ) {
    const analysisRunRepository = manager
      ? manager.getRepository(AnalysisRun)
      : this.analysisRunRepository;

    const recommendationRepository = manager
      ? manager.getRepository(Recommendation)
      : this.recommendationRepository;

    const analysisRun = await analysisRunRepository.findOne({
      where: { id: analysisRunId },
    });

    if (!analysisRun) {
      throw new NotFoundException(
        recommendationMessages.ANALYSIS_RUN_NOT_FOUND,
      );
    }

    if (analysisRun.status !== AnalysisStatus.RUNNING) {
      throw new BadRequestException(
        recommendationMessages.ANALYSIS_RUN_NOT_RUNNING,
      );
    }

    if (!recommendations.length) {
      throw new BadRequestException('حداقل یک پیشنهاد برای ثبت لازم است.');
    }

    const recommendationEntities = recommendations.map((recommendation) =>
      recommendationRepository.create({
        ...recommendation,
        priority: recommendation.priority ?? RecommendationPriority.MEDIUM,
        analysisRun,
      }),
    );

    const savedRecommendations = await recommendationRepository.save(
      recommendationEntities,
    );

    return {
      message: recommendationMessages.RECOMMENDATIONS_CREATED,
      data: savedRecommendations,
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
      throw new NotFoundException(
        recommendationMessages.ANALYSIS_RUN_NOT_FOUND,
      );
    }

    const recommendations = await this.recommendationRepository.find({
      where: {
        analysisRun: { id: analysisRunId },
      },
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: recommendationMessages.RECOMMENDATIONS_FOUND,
      data: recommendations,
    };
  }

  async findOne(userId: string, id: string) {
    const recommendation = await this.recommendationRepository.findOne({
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

    if (!recommendation) {
      throw new NotFoundException(
        recommendationMessages.RECOMMENDATION_NOT_FOUND,
      );
    }

    return {
      message: recommendationMessages.RECOMMENDATION_FOUND,
      data: recommendation,
    };
  }
}