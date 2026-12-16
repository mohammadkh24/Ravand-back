import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { contentMetricSnapshotMessages } from 'src/common/enums/messages.enum';
import { ContentItem } from 'src/modules/content-item/entities/content-item.entity';

import { ContentMetricSnapshot } from './entities/content-metric-snapshot.entity';
import { CreateContentMetricSnapshotDto } from './dto/create-content-metric-snapshot.dto';
import { UpdateContentMetricSnapshotDto } from './dto/update-content-metric-snapshot.dto';

@Injectable()
export class ContentMetricSnapshotService {
  constructor(
    @InjectRepository(ContentMetricSnapshot)
    private readonly snapshotRepository: Repository<ContentMetricSnapshot>,

    @InjectRepository(ContentItem)
    private readonly contentItemRepository: Repository<ContentItem>,
  ) {}

  async create(userId: string, dto: CreateContentMetricSnapshotDto) {
    const contentItem = await this.contentItemRepository.findOne({
      where: {
        id: dto.contentItemId,
        socialPage: {
          user: { id: userId },
        },
      },
    });

    if (!contentItem) {
      throw new NotFoundException(
        contentMetricSnapshotMessages.CONTENT_METRIC_SNAPSHOT_NOT_FOUND,
      );
    }

    const snapshot = this.snapshotRepository.create({
      views: dto.views,
      likes: dto.likes,
      comments: dto.comments,
      shares: dto.shares,
      saves: dto.saves,
      recordedAt: new Date(dto.recordedAt),
      contentItem,
    });

    const savedSnapshot = await this.snapshotRepository.save(snapshot);

    return {
      message: contentMetricSnapshotMessages.CONTENT_METRIC_SNAPSHOT_CREATED,
      data: savedSnapshot,
    };
  }

  async findAll(userId: string, contentItemId: string) {
    await this.findContentItemOrFail(userId, contentItemId);

    const snapshots = await this.snapshotRepository.find({
      where: {
        contentItem: {
          id: contentItemId,
          socialPage: {
            user: { id: userId },
          },
        },
      },
      order: {
        recordedAt: 'DESC',
      },
    });

    return {
      message: contentMetricSnapshotMessages.CONTENT_METRIC_SNAPSHOTS_FOUND,
      data: snapshots,
    };
  }

  async findOne(userId: string, id: string) {
    const snapshot = await this.findSnapshotOrFail(userId, id);

    return {
      message: contentMetricSnapshotMessages.CONTENT_METRIC_SNAPSHOT_FOUND,
      data: snapshot,
    };
  }

  async update(
    userId: string,
    id: string,
    dto: UpdateContentMetricSnapshotDto,
  ) {
    const snapshot = await this.findSnapshotOrFail(userId, id);

    const { contentItemId, recordedAt, ...updateData } = dto;

    Object.assign(snapshot, updateData);

    if (recordedAt) {
      snapshot.recordedAt = new Date(recordedAt);
    }

    const updatedSnapshot = await this.snapshotRepository.save(snapshot);

    return {
      message: contentMetricSnapshotMessages.CONTENT_METRIC_SNAPSHOT_UPDATED,
      data: updatedSnapshot,
    };
  }

  async remove(userId: string, id: string) {
    const snapshot = await this.findSnapshotOrFail(userId, id);

    await this.snapshotRepository.remove(snapshot);

    return {
      message: contentMetricSnapshotMessages.CONTENT_METRIC_SNAPSHOT_DELETED,
    };
  }

  private async findContentItemOrFail(userId: string, contentItemId: string) {
    const contentItem = await this.contentItemRepository.findOne({
      where: {
        id: contentItemId,
        socialPage: {
          user: { id: userId },
        },
      },
    });

    if (!contentItem) {
      throw new NotFoundException(
        contentMetricSnapshotMessages.CONTENT_METRIC_SNAPSHOT_NOT_FOUND,
      );
    }

    return contentItem;
  }

  private async findSnapshotOrFail(userId: string, id: string) {
    const snapshot = await this.snapshotRepository.findOne({
      where: {
        id,
        contentItem: {
          socialPage: {
            user: { id: userId },
          },
        },
      },
      relations: {
        contentItem: true,
      },
    });

    if (!snapshot) {
      throw new NotFoundException(
        contentMetricSnapshotMessages.CONTENT_METRIC_SNAPSHOT_NOT_FOUND,
      );
    }

    return snapshot;
  }
}
