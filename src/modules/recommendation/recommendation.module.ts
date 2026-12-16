
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AnalysisRun } from '../analysis-run/entities/analysis-run.entity';
import { RecommendationController } from './recommendation.controller';
import { Recommendation } from './entities/recommendation.entity';
import { RecommendationService } from './recommendation.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Recommendation, AnalysisRun]),
  ],
  controllers: [RecommendationController],
  providers: [RecommendationService],
  exports: [RecommendationService],
})
export class RecommendationModule {}
