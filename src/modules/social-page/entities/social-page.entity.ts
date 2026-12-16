import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { User } from '../../user/entities/user.entity';
import { entityNames } from 'src/common/enums/entity-name.enum';
import { ContentItem } from 'src/modules/content-item/entities/content-item.entity';

export enum SocialPlatform {
  INSTAGRAM = 'instagram',
}

@Entity(entityNames.Social_Page)
export class SocialPage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: SocialPlatform,
    default: SocialPlatform.INSTAGRAM,
  })
  platform: SocialPlatform;

  @Column({ length: 100 })
  username: string;

  @Column({
    type: 'varchar',
    length: 150,
    nullable: true,
  })
  title: string | null;

  @Column({ length: 100 })
  niche: string;

  @ManyToOne(() => User, (user) => user.socialPages, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => ContentItem, (contentItem) => contentItem.socialPage)
  contentItems: ContentItem[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
