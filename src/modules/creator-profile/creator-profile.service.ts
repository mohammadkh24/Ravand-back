import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreatorProfile } from './entities/creator-profile.entity';
import { User } from '../user/entities/user.entity';
import { CreateCreatorProfileDto } from './dto/create-creator-profile.dto';
import { UpdateCreatorProfileDto } from './dto/update-creator-profile.dto';
import {
  UserMessages,
  creatorProfileMessages,
} from 'src/common/enums/messages.enum';

@Injectable()
export class CreatorProfileService {
  constructor(
    @InjectRepository(CreatorProfile)
    private readonly creatorProfileRepository: Repository<CreatorProfile>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(userId: string, dto: CreateCreatorProfileDto) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException(UserMessages.USER_NOT_FOUND);
    }

    const existingProfile = await this.creatorProfileRepository.findOne({
      where: { user: { id: userId } },
    });

    if (existingProfile) {
      throw new ConflictException(
        creatorProfileMessages.CREATOR_PROFILE_ALREADY_EXISTS,
      );
    }

    const profile = this.creatorProfileRepository.create({
      ...dto,
      user,
    });

    return {
      data: await this.creatorProfileRepository.save(profile),
    };
  }

  async findOne(userId: string) {
    const profile = await this.creatorProfileRepository.findOne({
      where: { user: { id: userId } },
    });

    if (!profile) {
      throw new NotFoundException(
        creatorProfileMessages.CREATOR_PROFILE_NOT_FOUND,
      );
    }

    return { data: profile };
  }

  async update(userId: string, dto: UpdateCreatorProfileDto) {
    const profile = await this.creatorProfileRepository.findOne({
      where: { user: { id: userId } },
    });

    if (!profile) {
      throw new NotFoundException(
        creatorProfileMessages.CREATOR_PROFILE_NOT_FOUND,
      );
    }

    Object.assign(profile, dto);

    return {
      data: await this.creatorProfileRepository.save(profile),
    };
  }

  async remove(userId: string) {
    const profile = await this.creatorProfileRepository.findOne({
      where: { user: { id: userId } },
    });

    if (!profile) {
      throw new NotFoundException(
        creatorProfileMessages.CREATOR_PROFILE_NOT_FOUND,
      );
    }

    await this.creatorProfileRepository.remove(profile);

    return { message: creatorProfileMessages.CREATOR_PROFILE_DELETED };
  }
}
