import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

import { InsightCategory } from '../enums/insight-category.enum';
import { InsightSeverity } from '../enums/insight-severity.enum';

export class CreateInsightDto {
  @ApiProperty({
    example: 'نرخ تعامل صفحه مناسب است',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @ApiProperty({
    example: 'نرخ تعامل صفحه نسبت به میانگین عملکرد محتوا وضعیت مناسبی دارد.',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    enum: InsightCategory,
    example: InsightCategory.ENGAGEMENT,
  })
  @IsEnum(InsightCategory)
  category: InsightCategory;

  @ApiPropertyOptional({
    enum: InsightSeverity,
    example: InsightSeverity.MEDIUM,
  })
  @IsOptional()
  @IsEnum(InsightSeverity)
  severity?: InsightSeverity;
}
