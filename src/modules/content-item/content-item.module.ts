import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SocialPage } from 'src/modules/social-page/entities/social-page.entity';

import { ContentItemController } from './content-item.controller';
import { ContentItemService } from './content-item.service';
import { ContentItem } from './entities/content-item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ContentItem, SocialPage])],
  controllers: [ContentItemController],
  providers: [ContentItemService],
  exports: [ContentItemService],
})
export class ContentItemModule {}
