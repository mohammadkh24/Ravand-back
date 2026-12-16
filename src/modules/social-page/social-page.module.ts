import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SocialPage } from './entities/social-page.entity';
import { User } from '../user/entities/user.entity';
import { SocialPageController } from './social-page.controller';
import { SocialPageService } from './social-page.service';

@Module({
  imports: [TypeOrmModule.forFeature([SocialPage, User])],
  controllers: [SocialPageController],
  providers: [SocialPageService],
  exports: [SocialPageService],
})
export class SocialPageModule {}
