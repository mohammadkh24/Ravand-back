import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNotEmpty, IsUUID, Min } from 'class-validator';

export class CreateContentMetricSnapshotDto {
  @ApiProperty({ example: 'uuid-of-content-item' })
  @IsUUID()
  @IsNotEmpty()
  contentItemId: string;

  @ApiProperty({ example: 12500, minimum: 0 })
  @IsInt()
  @Min(0)
  views: number;

  @ApiProperty({ example: 850, minimum: 0 })
  @IsInt()
  @Min(0)
  likes: number;

  @ApiProperty({ example: 45, minimum: 0 })
  @IsInt()
  @Min(0)
  comments: number;

  @ApiProperty({ example: 32, minimum: 0 })
  @IsInt()
  @Min(0)
  shares: number;

  @ApiProperty({ example: 120, minimum: 0 })
  @IsInt()
  @Min(0)
  saves: number;

  @ApiProperty({ example: '2026-12-16T12:00:00.000Z' })
  @IsDateString()
  recordedAt: string;
}
