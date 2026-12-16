import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { SocialPage } from '../../social-page/entities/social-page.entity';
import { entityNames } from 'src/common/enums/entity-name.enum';

@Entity(entityNames.Page_Snapshot)
export class PageSnapshot {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int', default: 0 })
  followersCount: number;

  @Column({ type: 'int', default: 0 })
  followingCount: number;

  @Column({ type: 'int', default: 0 })
  postsCount: number;

  @Column({ type: 'int', default: 0 })
  averageLikes: number;

  @Column({ type: 'int', default: 0 })
  averageComments: number;

  @ManyToOne(() => SocialPage, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'social_page_id' })
  socialPage: SocialPage;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
