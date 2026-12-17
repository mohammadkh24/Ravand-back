import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, In, Repository } from 'typeorm';

import {
  analysisRunMessages,
  metricResultMessages,
} from 'src/common/enums/messages.enum';
import { AnalysisRun } from '../analysis-run/entities/analysis-run.entity';
import { AnalysisStatus } from '../analysis-run/enums/analysis-status.enum';
import { CreateMetricResultDto } from './dto/create-metric-result.dto';
import { MetricResult } from './entities/metric-result.entity';

@Injectable()
export class MetricResultService {
  constructor(
    @InjectRepository(MetricResult)
    private readonly metricResultRepository: Repository<MetricResult>,

    @InjectRepository(AnalysisRun)
    private readonly analysisRunRepository: Repository<AnalysisRun>,
  ) {}

  async createMany(
    analysisRunId: string,
    results: CreateMetricResultDto[],
    manager?: EntityManager,
  ) {
    const analysisRunRepository = manager
      ? manager.getRepository(AnalysisRun)
      : this.analysisRunRepository;

    const metricResultRepository = manager
      ? manager.getRepository(MetricResult)
      : this.metricResultRepository;

    const analysisRun = await analysisRunRepository.findOne({
      where: { id: analysisRunId },
    });

    if (!analysisRun) {
      throw new NotFoundException(analysisRunMessages.ANALYSIS_RUN_NOT_FOUND);
    }

    if (analysisRun.status !== AnalysisStatus.RUNNING) {
      throw new BadRequestException(
        metricResultMessages.ANALYSIS_RUN_NOT_RUNNING,
      );
    }

    if (results.length === 0) {
      throw new BadRequestException('حداقل یک نتیجه برای ثبت لازم است.');
    }

    const metricKeys = results.map((result) => result.metricKey);

    if (new Set(metricKeys).size !== metricKeys.length) {
      throw new BadRequestException(
        'کلید شاخص‌ها در یک درخواست نباید تکراری باشد.',
      );
    }

    const existingResults = await metricResultRepository.find({
      where: {
        analysisRun: { id: analysisRunId },
        metricKey: In(metricKeys),
      },
      select: {
        metricKey: true,
      },
    });

    if (existingResults.length > 0) {
      throw new BadRequestException(
        'بعضی از شاخص‌ها قبلاً برای این تحلیل ثبت شده‌اند.',
      );
    }

    const metricResults = results.map((result) =>
      metricResultRepository.create({
        metricKey: result.metricKey,
        value: result.value,
        unit: result.unit ?? null,
        analysisRun,
      }),
    );

    const savedResults = await metricResultRepository.save(metricResults);

    return {
      message: metricResultMessages.METRIC_RESULTS_CREATED,
      data: savedResults,
    };
  }

  async findAll(userId: string, analysisRunId: string) {
    const analysisRun = await this.analysisRunRepository.findOne({
      where: {
        id: analysisRunId,
        socialPage: {
          user: { id: userId },
        },
      },
    });

    if (!analysisRun) {
      throw new NotFoundException(analysisRunMessages.ANALYSIS_RUN_NOT_FOUND);
    }

    const metricResults = await this.metricResultRepository.find({
      where: {
        analysisRun: { id: analysisRunId },
      },
      order: {
        createdAt: 'ASC',
      },
    });

    return {
      message: metricResultMessages.METRIC_RESULTS_FOUND,
      data: metricResults,
    };
  }

  async findOne(userId: string, id: string) {
    const metricResult = await this.metricResultRepository.findOne({
      where: {
        id,
        analysisRun: {
          socialPage: {
            user: { id: userId },
          },
        },
      },
      relations: {
        analysisRun: true,
      },
    });

    if (!metricResult) {
      throw new NotFoundException(metricResultMessages.METRIC_RESULT_NOT_FOUND);
    }

    return {
      message: metricResultMessages.METRIC_RESULT_FOUND,
      data: metricResult,
    };
  }
}