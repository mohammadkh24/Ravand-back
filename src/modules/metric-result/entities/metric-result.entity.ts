import { entityNames } from 'src/common/enums/entity-name.enum';
import { AnalysisRun } from 'src/modules/analysis-run/entities/analysis-run.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

@Entity(entityNames.Metric_Result)
@Unique(['analysisRun', 'metricKey'])
export class MetricResult {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'metric_key', type: 'varchar', length: 100 })
  metricKey: string;

  @Column({ type: 'double precision' })
  value: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  unit: string | null;

  @ManyToOne(() => AnalysisRun, (analysisRun) => analysisRun.metricResults, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'analysis_run_id' })
  analysisRun: AnalysisRun;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
