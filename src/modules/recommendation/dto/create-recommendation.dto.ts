import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

import { RecommendationCategory } from '../enums/recommendation-category.enum';
import { RecommendationPriority } from '../enums/recommendation-priority.enum';

export class CreateRecommendationDto {
  @ApiProperty({
    example: 'افزایش انتشار محتوای ویدیویی',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @ApiProperty({
    example:
      'با توجه به عملکرد بهتر ویدیوها، تعداد انتشار Reel را در برنامه محتوایی افزایش دهید.',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    enum: RecommendationCategory,
    example: RecommendationCategory.CONTENT,
  })
  @IsEnum(RecommendationCategory)
  category: RecommendationCategory;

  @ApiPropertyOptional({
    enum: RecommendationPriority,
    example: RecommendationPriority.HIGH,
  })
  @IsOptional()
  @IsEnum(RecommendationPriority)
  priority?: RecommendationPriority;
}
