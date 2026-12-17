import {
  Controller,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { Request } from 'express';

import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';

import { AnalysisEngineOrchestratorService } from './analysis-engine-orchestrator.service';

@ApiTags('Analysis Engine')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('analysis-runs')
export class AnalysisEngineController {
  constructor(
    private readonly analysisEngineOrchestrator: AnalysisEngineOrchestratorService,
  ) {}

  @Post(':id/execute')
  @ApiOperation({ summary: 'Execute an analysis run' })
  async execute(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: Request & { user: { id: string } },
  ) {
    const result = await this.analysisEngineOrchestrator.execute(
      req.user.id,
      id,
    );

    return {
      message: 'تحلیل با موفقیت اجرا شد.',
      data: result,
    };
  }
}
