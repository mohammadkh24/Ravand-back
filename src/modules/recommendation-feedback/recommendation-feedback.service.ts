import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { recommendationFeedbackMessages } from 'src/common/enums/messages.enum';
import { Recommendation } from '../recommendation/entities/recommendation.entity';
import { RecommendationFeedback } from './entities/recommendation-feedback.entity';
import { CreateRecommendationFeedbackDto } from './dto/create-recommendation-feedback.dto';
import { UpdateRecommendationFeedbackDto } from './dto/update-recommendation-feedback.dto';
import { RecommendationFeedbackStatus } from './enums/recommendation-feedback-status.enum';

@Injectable()
export class RecommendationFeedbackService {
  constructor(
    @InjectRepository(RecommendationFeedback)
    private readonly recommendationFeedbackRepository: Repository<RecommendationFeedback>,

    @InjectRepository(Recommendation)
    private readonly recommendationRepository: Repository<Recommendation>,
  ) {}

  async create(userId: string, dto: CreateRecommendationFeedbackDto) {
    const recommendation = await this.recommendationRepository.findOne({
      where: {
        id: dto.recommendationId,
        analysisRun: {
          socialPage: {
            user: { id: userId },
          },
        },
      },
    });

    if (!recommendation) {
      throw new NotFoundException(
        recommendationFeedbackMessages.RECOMMENDATION_NOT_FOUND,
      );
    }

    const existingFeedback =
      await this.recommendationFeedbackRepository.findOne({
        where: {
          recommendation: { id: recommendation.id },
        },
      });

    if (existingFeedback) {
      throw new ConflictException(
        recommendationFeedbackMessages.RECOMMENDATION_FEEDBACK_ALREADY_EXISTS,
      );
    }

    if (dto.status === RecommendationFeedbackStatus.COMPLETED) {
      throw new BadRequestException(
        recommendationFeedbackMessages.RECOMMENDATION_FEEDBACK_INVALID_STATUS,
      );
    }

    const feedback = this.recommendationFeedbackRepository.create({
      status: dto.status,
      comment: dto.comment,
      recommendation,
    });

    const savedFeedback =
      await this.recommendationFeedbackRepository.save(feedback);

    return {
      message: recommendationFeedbackMessages.RECOMMENDATION_FEEDBACK_CREATED,
      data: savedFeedback,
    };
  }

  async findAll(userId: string, recommendationId: string) {
    const recommendation = await this.recommendationRepository.findOne({
      where: {
        id: recommendationId,
        analysisRun: {
          socialPage: {
            user: { id: userId },
          },
        },
      },
    });

    if (!recommendation) {
      throw new NotFoundException(
        recommendationFeedbackMessages.RECOMMENDATION_NOT_FOUND,
      );
    }

    const feedback = await this.recommendationFeedbackRepository.findOne({
      where: {
        recommendation: { id: recommendationId },
      },
    });

    return {
      message: recommendationFeedbackMessages.RECOMMENDATION_FEEDBACK_FOUND,
      data: feedback,
    };
  }

  async findOne(userId: string, id: string) {
    const feedback = await this.recommendationFeedbackRepository.findOne({
      where: {
        id,
        recommendation: {
          analysisRun: {
            socialPage: {
              user: { id: userId },
            },
          },
        },
      },
      relations: {
        recommendation: true,
      },
    });

    if (!feedback) {
      throw new NotFoundException(
        recommendationFeedbackMessages.RECOMMENDATION_FEEDBACK_NOT_FOUND,
      );
    }

    return {
      message: recommendationFeedbackMessages.RECOMMENDATION_FEEDBACK_FOUND,
      data: feedback,
    };
  }

  async update(
    userId: string,
    id: string,
    dto: UpdateRecommendationFeedbackDto,
  ) {
    const feedback = await this.recommendationFeedbackRepository.findOne({
      where: {
        id,
        recommendation: {
          analysisRun: {
            socialPage: {
              user: { id: userId },
            },
          },
        },
      },
      relations: {
        recommendation: true,
      },
    });

    if (!feedback) {
      throw new NotFoundException(
        recommendationFeedbackMessages.RECOMMENDATION_FEEDBACK_NOT_FOUND,
      );
    }

    if (dto.status === RecommendationFeedbackStatus.COMPLETED) {
      if (feedback.status !== RecommendationFeedbackStatus.ACCEPTED) {
        throw new BadRequestException(
          recommendationFeedbackMessages.RECOMMENDATION_FEEDBACK_INVALID_STATUS,
        );
      }
    }

    if (dto.status !== undefined) {
      feedback.status = dto.status;
    }

    if (dto.comment !== undefined) {
      feedback.comment = dto.comment;
    }

    const updatedFeedback =
      await this.recommendationFeedbackRepository.save(feedback);

    return {
      message: recommendationFeedbackMessages.RECOMMENDATION_FEEDBACK_UPDATED,
      data: updatedFeedback,
    };
  }
}
