
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { SocialPage } from './entities/social-page.entity';
import { User } from '../user/entities/user.entity';
import { CreateSocialPageDto } from './dto/create-social-page.dto';
import { UpdateSocialPageDto } from './dto/update-social-page.dto';

import {
  UserMessages,
  socialPageMessages,
} from 'src/common/enums/messages.enum';

@Injectable()
export class SocialPageService {
  constructor(
    @InjectRepository(SocialPage)
    private readonly socialPageRepository: Repository<SocialPage>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(userId: string, dto: CreateSocialPageDto) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException(UserMessages.USER_NOT_FOUND);
    }

    const existingPage = await this.socialPageRepository.findOne({
      where: {
        username: dto.username,
        platform: dto.platform,
        user: { id: userId },
      },
    });

    if (existingPage) {
      throw new ConflictException(
        socialPageMessages.SOCIAL_PAGE_ALREADY_EXISTS,
      );
    }

    const page = this.socialPageRepository.create({
      ...dto,
      user,
    });

    return {
      data: await this.socialPageRepository.save(page),
    };
  }

  async findAll(userId: string) {
    const pages = await this.socialPageRepository.find({
      where: { user: { id: userId } },
      order: { createdAt: 'DESC' },
    });

    return { data: pages };
  }

  async findOne(userId: string, pageId: string) {
    const page = await this.socialPageRepository.findOne({
      where: {
        id: pageId,
        user: { id: userId },
      },
    });

    if (!page) {
      throw new NotFoundException(
        socialPageMessages.SOCIAL_PAGE_NOT_FOUND,
      );
    }

    return { data: page };
  }

  async update(
    userId: string,
    pageId: string,
    dto: UpdateSocialPageDto,
  ) {
    const page = await this.findPageOrFail(userId, pageId);

    Object.assign(page, dto);

    return {
      data: await this.socialPageRepository.save(page),
    };
  }

  async remove(userId: string, pageId: string) {
    const page = await this.findPageOrFail(userId, pageId);

    await this.socialPageRepository.remove(page);

    return {
      message: socialPageMessages.SOCIAL_PAGE_DELETED,
    };
  }

  private async findPageOrFail(userId: string, pageId: string) {
    const page = await this.socialPageRepository.findOne({
      where: {
        id: pageId,
        user: { id: userId },
      },
    });

    if (!page) {
      throw new NotFoundException(
        socialPageMessages.SOCIAL_PAGE_NOT_FOUND,
      );
    }

    return page;
  }
}
