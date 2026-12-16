import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateMetricResultDto {
  @ApiProperty({
    example: 'engagement_rate',
    description: 'Unique metric identifier within an analysis run',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  metricKey: string;

  @ApiProperty({
    example: 4.8,
    description: 'Calculated metric value',
  })
  @IsNumber({ allowNaN: false, allowInfinity: false })
  value: number;

  @ApiPropertyOptional({
    example: 'percent',
    description: 'Metric measurement unit',
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  unit?: string;
}
