import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { PageSnapshot } from './entities/page-snapshot.entity';
import { SocialPage } from '../social-page/entities/social-page.entity';
import { CreatePageSnapshotDto } from './dto/create-page-snapshot.dto';
import { UpdatePageSnapshotDto } from './dto/update-page-snapshot.dto';

import {
  pageSnapshotMessages,
  socialPageMessages,
} from 'src/common/enums/messages.enum';

@Injectable()
export class PageSnapshotService {
  constructor(
    @InjectRepository(PageSnapshot)
    private readonly pageSnapshotRepository: Repository<PageSnapshot>,
    @InjectRepository(SocialPage)
    private readonly socialPageRepository: Repository<SocialPage>,
  ) {}

  async create(userId: string, dto: CreatePageSnapshotDto) {
    const socialPage = await this.socialPageRepository.findOne({
      where: {
        id: dto.socialPageId,
        user: { id: userId },
      },
    });

    if (!socialPage) {
      throw new NotFoundException(socialPageMessages.SOCIAL_PAGE_NOT_FOUND);
    }

    const snapshot = this.pageSnapshotRepository.create({
      followersCount: dto.followersCount,
      followingCount: dto.followingCount,
      postsCount: dto.postsCount,
      averageLikes: dto.averageLikes,
      averageComments: dto.averageComments,
      socialPage,
    });

    return {
      data: await this.pageSnapshotRepository.save(snapshot),
    };
  }

  async findAll(userId: string, socialPageId: string) {
    await this.findSocialPageOrFail(userId, socialPageId);

    const snapshots = await this.pageSnapshotRepository.find({
      where: {
        socialPage: { id: socialPageId },
      },
      order: { createdAt: 'DESC' },
    });

    return { data: snapshots };
  }

  async findOne(userId: string, snapshotId: string) {
    const snapshot = await this.pageSnapshotRepository.findOne({
      where: {
        id: snapshotId,
        socialPage: {
          user: { id: userId },
        },
      },
    });

    if (!snapshot) {
      throw new NotFoundException(pageSnapshotMessages.PAGE_SNAPSHOT_NOT_FOUND);
    }

    return { data: snapshot };
  }

  async update(userId: string, snapshotId: string, dto: UpdatePageSnapshotDto) {
    const snapshot = await this.findSnapshotOrFail(userId, snapshotId);

    Object.assign(snapshot, {
      followersCount: dto.followersCount,
      followingCount: dto.followingCount,
      postsCount: dto.postsCount,
      averageLikes: dto.averageLikes,
      averageComments: dto.averageComments,
    });

    return {
      data: await this.pageSnapshotRepository.save(snapshot),
    };
  }

  async remove(userId: string, snapshotId: string) {
    const snapshot = await this.findSnapshotOrFail(userId, snapshotId);

    await this.pageSnapshotRepository.remove(snapshot);

    return {
      message: pageSnapshotMessages.PAGE_SNAPSHOT_DELETED,
    };
  }

  private async findSocialPageOrFail(userId: string, socialPageId: string) {
    const socialPage = await this.socialPageRepository.findOne({
      where: {
        id: socialPageId,
        user: { id: userId },
      },
    });

    if (!socialPage) {
      throw new NotFoundException(socialPageMessages.SOCIAL_PAGE_NOT_FOUND);
    }

    return socialPage;
  }

  private async findSnapshotOrFail(userId: string, snapshotId: string) {
    const snapshot = await this.pageSnapshotRepository.findOne({
      where: {
        id: snapshotId,
        socialPage: {
          user: { id: userId },
        },
      },
    });

    if (!snapshot) {
      throw new NotFoundException(pageSnapshotMessages.PAGE_SNAPSHOT_NOT_FOUND);
    }

    return snapshot;
  }
}
