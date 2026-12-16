import { entityNames } from 'src/common/enums/entity-name.enum';
import { CreatorProfile } from 'src/modules/creator-profile/entities/creator-profile.entity';
import { SocialPage } from 'src/modules/social-page/entities/social-page.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserRole } from '../enums/user-role.enum';

@Entity(entityNames.User)
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 255 })
  email: string;

  @Column({ name: 'password_hash', select: false })
  passwordHash: string;

  @OneToOne(() => CreatorProfile, (creatorProfile) => creatorProfile.user)
  creatorProfile: CreatorProfile;

  @OneToMany(() => SocialPage, (socialPage) => socialPage.user)
  socialPages: SocialPage[];
  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
