import { entityNames } from 'src/common/enums/entity-name.enum';
import { Recommendation } from 'src/modules/recommendation/entities/recommendation.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { RecommendationFeedbackStatus } from '../enums/recommendation-feedback-status.enum';

@Entity(entityNames.Recommendation_Feedback)
export class RecommendationFeedback {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: RecommendationFeedbackStatus,
  })
  status: RecommendationFeedbackStatus;

  @Column({
    type: 'text',
    nullable: true,
  })
  comment: string | null;

  @OneToOne(() => Recommendation, (recommendation) => recommendation.feedback, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'recommendation_id' })
  recommendation: Recommendation;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
