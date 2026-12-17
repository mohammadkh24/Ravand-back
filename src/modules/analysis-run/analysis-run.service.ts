import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, In, Repository } from 'typeorm';

import {
  analysisRunMessages,
  socialPageMessages,
} from 'src/common/enums/messages.enum';

import { AnalysisRun } from './entities/analysis-run.entity';
import { AnalysisStatus } from './enums/analysis-status.enum';
import { CreateAnalysisRunDto } from './dto/create-analysis-run.dto';
import { SocialPage } from '../social-page/entities/social-page.entity';

@Injectable()
export class AnalysisRunService {
  constructor(
    @InjectRepository(AnalysisRun)
    private readonly analysisRunRepository: Repository<AnalysisRun>,

    @InjectRepository(SocialPage)
    private readonly socialPageRepository: Repository<SocialPage>,
  ) {}

  async create(userId: string, dto: CreateAnalysisRunDto) {
    const socialPage = await this.socialPageRepository.findOne({
      where: {
        id: dto.socialPageId,
        user: { id: userId },
      },
    });

    if (!socialPage) {
      throw new NotFoundException(socialPageMessages.SOCIAL_PAGE_NOT_FOUND);
    }

    const analysisRun = this.analysisRunRepository.create({
      socialPage,
      status: AnalysisStatus.PENDING,
    });

    const savedAnalysisRun = await this.analysisRunRepository.save(analysisRun);

    return {
      message: analysisRunMessages.ANALYSIS_RUN_CREATED,
      data: savedAnalysisRun,
    };
  }

  async findAll(userId: string) {
    const analysisRuns = await this.analysisRunRepository.find({
      where: {
        socialPage: {
          user: { id: userId },
        },
      },
      relations: {
        socialPage: true,
      },
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      message: analysisRunMessages.ANALYSIS_RUNS_FOUND,
      data: analysisRuns,
    };
  }

  async findOne(userId: string, id: string) {
    const analysisRun = await this.analysisRunRepository.findOne({
      where: {
        id,
        socialPage: {
          user: { id: userId },
        },
      },
      relations: {
        socialPage: true,
      },
    });

    if (!analysisRun) {
      throw new NotFoundException(analysisRunMessages.ANALYSIS_RUN_NOT_FOUND);
    }

    return {
      message: analysisRunMessages.ANALYSIS_RUN_FOUND,
      data: analysisRun,
    };
  }

  async markAsRunning(id: string) {
    const result = await this.analysisRunRepository.update(
      {
        id,
        status: AnalysisStatus.PENDING,
      },
      {
        status: AnalysisStatus.RUNNING,
        startedAt: new Date(),
      },
    );

    if (result.affected === 0) {
      await this.findAnalysisRunOrFail(id);

      throw new BadRequestException(
        analysisRunMessages.ANALYSIS_RUN_ALREADY_STARTED,
      );
    }

    return this.findAnalysisRunOrFail(id);
  }

  
async markAsCompleted(id: string, manager?: EntityManager) {
  const repository = manager
    ? manager.getRepository(AnalysisRun)
    : this.analysisRunRepository;

  const result = await repository.update(
    {
      id,
      status: AnalysisStatus.RUNNING,
    },
    {
      status: AnalysisStatus.COMPLETED,
      completedAt: new Date(),
      errorMessage: null,
    },
  );

  if (result.affected === 0) {
    const analysisRun = await repository.findOne({
      where: { id },
    });

    if (!analysisRun) {
      throw new NotFoundException(
        analysisRunMessages.ANALYSIS_RUN_NOT_FOUND,
      );
    }

    throw new BadRequestException(
      analysisRunMessages.ANALYSIS_RUN_CANNOT_COMPLETE,
    );
  }

  return repository.findOne({
    where: { id },
  });
}


  async markAsFailed(id: string, errorMessage: string) {
    const result = await this.analysisRunRepository.update(
      {
        id,
        status: In([AnalysisStatus.PENDING, AnalysisStatus.RUNNING]),
      },
      {
        status: AnalysisStatus.FAILED,
        completedAt: new Date(),
        errorMessage,
      },
    );

    if (result.affected === 0) {
      await this.findAnalysisRunOrFail(id);

      throw new BadRequestException(analysisRunMessages.ANALYSIS_RUN_FAILED);
    }

    return this.findAnalysisRunOrFail(id);
  }

  private async findAnalysisRunOrFail(id: string) {
    const analysisRun = await this.analysisRunRepository.findOne({
      where: { id },
    });

    if (!analysisRun) {
      throw new NotFoundException(analysisRunMessages.ANALYSIS_RUN_NOT_FOUND);
    }

    return analysisRun;
  }
}