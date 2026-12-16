import { entityNames } from 'src/common/enums/entity-name.enum';
import { AnalysisRun } from 'src/modules/analysis-run/entities/analysis-run.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { RecommendationCategory } from '../enums/recommendation-category.enum';
import { RecommendationPriority } from '../enums/recommendation-priority.enum';

@Entity(entityNames.Recommendation)
export class Recommendation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: RecommendationCategory,
  })
  category: RecommendationCategory;

  @Column({
    type: 'enum',
    enum: RecommendationPriority,
    default: RecommendationPriority.MEDIUM,
  })
  priority: RecommendationPriority;

  @ManyToOne(() => AnalysisRun, (analysisRun) => analysisRun.recommendations, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'analysis_run_id' })
  analysisRun: AnalysisRun;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
