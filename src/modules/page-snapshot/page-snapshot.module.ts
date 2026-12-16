import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PageSnapshot } from './entities/page-snapshot.entity';
import { SocialPage } from '../social-page/entities/social-page.entity';

import { PageSnapshotController } from './page-snapshot.controller';
import { PageSnapshotService } from './page-snapshot.service';

@Module({
  imports: [TypeOrmModule.forFeature([PageSnapshot, SocialPage])],
  controllers: [PageSnapshotController],
  providers: [PageSnapshotService],
  exports: [PageSnapshotService],
})
export class PageSnapshotModule {}
