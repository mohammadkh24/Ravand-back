import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CreatorProfile } from './entities/creator-profile.entity';
import { CreatorProfileController } from './creator-profile.controller';
import { CreatorProfileService } from './creator-profile.service';
import { User } from '../user/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CreatorProfile, User])],
  controllers: [CreatorProfileController],
  providers: [CreatorProfileService],
})
export class CreatorProfileModule {}