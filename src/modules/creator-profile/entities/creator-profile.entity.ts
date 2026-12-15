import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { User } from '../../user/entities/user.entity';
import { ExperienceLevel } from '../enums/experience-level.enum';
import { CreatorGoal } from '../enums/creator-goal.enum';

@Entity('creator_profiles')
export class CreatorProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, (user) => user.creatorProfile, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'display_name', length: 100 })
  displayName: string;

  @Column({
    name: 'experience_level',
    type: 'enum',
    enum: ExperienceLevel,
  })
  experienceLevel: ExperienceLevel;

  @Column({
    name: 'primary_goal',
    type: 'enum',
    enum: CreatorGoal,
  })
  primaryGoal: CreatorGoal;

  @Column({ length: 100 })
  niche: string;
}
