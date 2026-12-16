import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

import { RecommendationFeedbackStatus } from '../enums/recommendation-feedback-status.enum';

export class CreateRecommendationFeedbackDto {
  @ApiProperty({
    format: 'uuid',
    example: 'a5e7d2f0-1234-4567-8901-123456789abc',
  })
  @IsUUID()
  recommendationId: string;

  @ApiProperty({
    enum: RecommendationFeedbackStatus,
    example: RecommendationFeedbackStatus.ACCEPTED,
  })
  @IsEnum(RecommendationFeedbackStatus)
  status: RecommendationFeedbackStatus;

  @ApiPropertyOptional({
    example: 'این پیشنهاد را در برنامه محتوایی هفته آینده اجرا می‌کنم.',
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  comment?: string;
}
