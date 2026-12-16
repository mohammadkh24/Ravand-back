import { PartialType } from '@nestjs/swagger';
import { CreateContentMetricSnapshotDto } from './create-content-metric-snapshot.dto';

export class UpdateContentMetricSnapshotDto extends PartialType(CreateContentMetricSnapshotDto) {}
