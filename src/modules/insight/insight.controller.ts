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
import { InsightService } from './insight.service';

@Controller('insights')
@ApiTags('Insights')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class InsightController {
  constructor(private readonly insightService: InsightService) {}

  @Get()
  @ApiOperation({
    summary: 'Get insights of an analysis run',
  })
  findAll(
    @Req() req: Request & { user: { id: string } },
    @Query('analysisRunId', ParseUUIDPipe) analysisRunId: string,
  ) {
    return this.insightService.findAll(req.user.id, analysisRunId);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get insight details',
  })
  findOne(
    @Req() req: Request & { user: { id: string } },
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.insightService.findOne(req.user.id, id);
  }
}
