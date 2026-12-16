import { PartialType } from '@nestjs/swagger';
import { CreateMetricResultDto } from './create-metric-result.dto';

export class UpdateMetricResultDto extends PartialType(CreateMetricResultDto) {}
