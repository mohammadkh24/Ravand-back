import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { contentItemMessages } from 'src/common/enums/messages.enum';
import { SocialPage } from 'src/modules/social-page/entities/social-page.entity';

import { ContentItem } from './entities/content-item.entity';
import { CreateContentItemDto } from './dto/create-content-item.dto';
import { UpdateContentItemDto } from './dto/update-content-item.dto';

@Injectable()
export class ContentItemService {
  constructor(
    @InjectRepository(ContentItem)
    private readonly contentItemRepository: Repository<ContentItem>,

    @InjectRepository(SocialPage)
    private readonly socialPageRepository: Repository<SocialPage>,
  ) {}

  async create(userId: string, dto: CreateContentItemDto) {
    const socialPage = await this.socialPageRepository.findOne({
      where: {
        id: dto.socialPageId,
        user: { id: userId },
      },
    });

    if (!socialPage) {
      throw new NotFoundException(contentItemMessages.CONTENT_ITEM_NOT_FOUND);
    }

    const contentItem = this.contentItemRepository.create({
      title: dto.title,
      caption: dto.caption,
      contentType: dto.contentType,
      contentUrl: dto.contentUrl,
      publishedAt: new Date(dto.publishedAt),
      socialPage,
    });

    const savedContentItem = await this.contentItemRepository.save(contentItem);

    return {
      message: contentItemMessages.CONTENT_ITEM_CREATED,
      data: savedContentItem,
    };
  }

  async findAll(userId: string) {
    const contentItems = await this.contentItemRepository.find({
      where: {
        socialPage: {
          user: { id: userId },
        },
      },
      relations: {
        socialPage: true,
      },
      order: {
        publishedAt: 'DESC',
      },
    });

    return {
      message: contentItemMessages.CONTENT_ITEMS_FOUND,
      data: contentItems,
    };
  }

  async findOne(userId: string, id: string) {
    const contentItem = await this.findContentItemOrFail(userId, id);

    return {
      message: contentItemMessages.CONTENT_ITEM_FOUND,
      data: contentItem,
    };
  }

  async update(userId: string, id: string, dto: UpdateContentItemDto) {
    const contentItem = await this.findContentItemOrFail(userId, id);

    const { socialPageId, ...updateData } = dto;

    Object.assign(contentItem, updateData);

    if (dto.publishedAt) {
      contentItem.publishedAt = new Date(dto.publishedAt);
    }

    const updatedContentItem =
      await this.contentItemRepository.save(contentItem);

    return {
      message: contentItemMessages.CONTENT_ITEM_UPDATED,
      data: updatedContentItem,
    };
  }

  async remove(userId: string, id: string) {
    const contentItem = await this.findContentItemOrFail(userId, id);

    await this.contentItemRepository.remove(contentItem);

    return {
      message: contentItemMessages.CONTENT_ITEM_DELETED,
    };
  }

  private async findContentItemOrFail(userId: string, id: string) {
    const contentItem = await this.contentItemRepository.findOne({
      where: {
        id,
        socialPage: {
          user: { id: userId },
        },
      },
      relations: {
        socialPage: true,
      },
    });

    if (!contentItem) {
      throw new NotFoundException(contentItemMessages.CONTENT_ITEM_NOT_FOUND);
    }

    return contentItem;
  }
}
