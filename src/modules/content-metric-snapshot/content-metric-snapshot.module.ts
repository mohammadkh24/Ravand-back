import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ContentItem } from 'src/modules/content-item/entities/content-item.entity';

import { ContentMetricSnapshotController } from './content-metric-snapshot.controller';
import { ContentMetricSnapshotService } from './content-metric-snapshot.service';
import { ContentMetricSnapshot } from './entities/content-metric-snapshot.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ContentMetricSnapshot, ContentItem])],
  controllers: [ContentMetricSnapshotController],
  providers: [ContentMetricSnapshotService],
  exports: [ContentMetricSnapshotService],
})
export class ContentMetricSnapshotModule {}
