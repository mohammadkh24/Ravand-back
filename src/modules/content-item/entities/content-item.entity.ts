import { entityNames } from 'src/common/enums/entity-name.enum';
import { SocialPage } from 'src/modules/social-page/entities/social-page.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { ContentType } from '../enums/content-type.enum';
import { ContentMetricSnapshot } from 'src/modules/content-metric-snapshot/entities/content-metric-snapshot.entity';

@Entity(entityNames.Content_Item)
export class ContentItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 150, nullable: true })
  title: string;

  @Column({ type: 'text', nullable: true })
  caption: string;

  @Column({
    type: 'enum',
    enum: ContentType,
  })
  contentType: ContentType;

  @Column({ name: 'content_url', length: 500, nullable: true })
  contentUrl: string;

  @Column({ name: 'published_at', type: 'timestamp' })
  publishedAt: Date;

  @ManyToOne(() => SocialPage, (socialPage) => socialPage.contentItems, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'social_page_id' })
  socialPage: SocialPage;

  @OneToMany(
    () => ContentMetricSnapshot,
    (metricSnapshot) => metricSnapshot.contentItem,
  )
  metricSnapshots: ContentMetricSnapshot[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
