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
import { RecommendationService } from './recommendation.service';

@Controller('recommendations')
@ApiTags('Recommendations')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

  @Get()
  @ApiOperation({
    summary: 'Get recommendations of an analysis run',
  })
  findAll(
    @Req() req: Request & { user: { id: string } },
    @Query('analysisRunId', ParseUUIDPipe) analysisRunId: string,
  ) {
    return this.recommendationService.findAll(req.user.id, analysisRunId);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get recommendation details',
  })
  findOne(
    @Req() req: Request & { user: { id: string } },
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.recommendationService.findOne(req.user.id, id);
  }
}
