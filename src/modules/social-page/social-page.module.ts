import { Module } from '@nestjs/common';
import { SocialPageService } from './social-page.service';
import { SocialPageController } from './social-page.controller';

@Module({
  controllers: [SocialPageController],
  providers: [SocialPageService],
})
export class SocialPageModule {}
