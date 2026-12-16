import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Recommendation } from '../recommendation/entities/recommendation.entity';
import { RecommendationFeedbackController } from './recommendation-feedback.controller';
import { RecommendationFeedback } from './entities/recommendation-feedback.entity';
import { RecommendationFeedbackService } from './recommendation-feedback.service';

@Module({
  imports: [TypeOrmModule.forFeature([RecommendationFeedback, Recommendation])],
  controllers: [RecommendationFeedbackController],
  providers: [RecommendationFeedbackService],
  exports: [RecommendationFeedbackService],
})
export class RecommendationFeedbackModule {}
