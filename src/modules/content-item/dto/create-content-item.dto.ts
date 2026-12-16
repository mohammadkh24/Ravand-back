import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

import { ContentType } from '../enums/content-type.enum';

export class CreateContentItemDto {
  @ApiProperty({ example: 'uuid-of-social-page' })
  @IsUUID()
  socialPageId: string;

  @ApiPropertyOptional({ example: 'آموزش برنامه‌نویسی' })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  title?: string;

  @ApiPropertyOptional({ example: 'توضیحات مربوط به محتوای منتشرشده...' })
  @IsOptional()
  @IsString()
  caption?: string;

  @ApiProperty({
    enum: ContentType,
    example: ContentType.POST,
  })
  @IsEnum(ContentType)
  contentType: ContentType;

  @ApiPropertyOptional({
    example: 'https://example.com/content/123',
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  contentUrl?: string;

  @ApiProperty({ example: '2026-12-16T10:30:00.000Z' })
  @IsDateString()
  publishedAt: string;
}
