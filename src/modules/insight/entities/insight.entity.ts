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

import { InsightCategory } from '../enums/insight-category.enum';
import { InsightSeverity } from '../enums/insight-severity.enum';

@Entity(entityNames.Insight)
export class Insight {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: InsightCategory,
  })
  category: InsightCategory;

  @Column({
    type: 'enum',
    enum: InsightSeverity,
    default: InsightSeverity.MEDIUM,
  })
  severity: InsightSeverity;

  @ManyToOne(() => AnalysisRun, (analysisRun) => analysisRun.insights, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'analysis_run_id' })
  analysisRun: AnalysisRun;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
