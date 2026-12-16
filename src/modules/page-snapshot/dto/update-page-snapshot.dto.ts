import { PartialType } from '@nestjs/swagger';
import { CreatePageSnapshotDto } from './create-page-snapshot.dto';

export class UpdatePageSnapshotDto extends PartialType(CreatePageSnapshotDto) {}
