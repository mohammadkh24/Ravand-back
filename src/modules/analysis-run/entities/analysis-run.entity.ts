import { entityNames } from 'src/common/enums/entity-name.enum';
import { SocialPage } from 'src/modules/social-page/entities/social-page.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { AnalysisStatus } from '../enums/analysis-status.enum';

@Entity(entityNames.Analysis_Run)
export class AnalysisRun {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: AnalysisStatus,
    default: AnalysisStatus.PENDING,
  })
  status: AnalysisStatus;

  @Column({ name: 'started_at', type: 'timestamp', nullable: true })
  startedAt: Date | null;

  @Column({ name: 'completed_at', type: 'timestamp', nullable: true })
  completedAt: Date | null;

  @Column({ name: 'error_message', type: 'text', nullable: true })
  errorMessage: string | null;

  @ManyToOne(() => SocialPage, (socialPage) => socialPage.analysisRuns, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'social_page_id' })
  socialPage: SocialPage;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
