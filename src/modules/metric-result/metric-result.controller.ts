import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';

import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { MetricResultService } from './metric-result.service';

@Controller('metric-results')
@ApiTags('Metric Results')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class MetricResultController {
  constructor(private readonly metricResultService: MetricResultService) {}

  @Get()
  @ApiOperation({
    summary: 'Get metric results of an analysis run',
  })
  findAll(
    @Req() req: Request & { user: { id: string } },
    @Query('analysisRunId', ParseUUIDPipe) analysisRunId: string,
  ) {
    return this.metricResultService.findAll(req.user.id, analysisRunId);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get metric result details',
  })
  findOne(
    @Req() req: Request & { user: { id: string } },
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.metricResultService.findOne(req.user.id, id);
  }
}
