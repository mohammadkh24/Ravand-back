import { entityNames } from 'src/common/enums/entity-name.enum';
import { ContentItem } from 'src/modules/content-item/entities/content-item.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity(entityNames.Content_Metric_Snapshot)
export class ContentMetricSnapshot {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ default: 0 })
  views: number;

  @Column({ default: 0 })
  likes: number;

  @Column({ default: 0 })
  comments: number;

  @Column({ default: 0 })
  shares: number;

  @Column({ default: 0 })
  saves: number;

  @ManyToOne(() => ContentItem, (contentItem) => contentItem.metricSnapshots, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'content_item_id' })
  contentItem: ContentItem;

  @Column({ name: 'recorded_at', type: 'timestamp' })
  recordedAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
