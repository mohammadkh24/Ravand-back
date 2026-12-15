import { entityNames } from 'src/common/enums/entity-name.enum';
import { CreatorProfile } from 'src/modules/creator-profile/entities/creator-profile.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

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

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
