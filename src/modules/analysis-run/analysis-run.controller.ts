
import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { Request } from 'express';

import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CreateAnalysisRunDto } from './dto/create-analysis-run.dto';
import { AnalysisRunService } from './analysis-run.service';

@Controller('analysis-runs')
@ApiTags('Analysis Runs')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class AnalysisRunController {
  constructor(
    private readonly analysisRunService: AnalysisRunService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new analysis run' })
  create(
    @Req() req: Request & { user: { id: string } },
    @Body() dto: CreateAnalysisRunDto,
  ) {
    return this.analysisRunService.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all analysis runs of current user' })
  findAll(@Req() req: Request & { user: { id: string } }) {
    return this.analysisRunService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get analysis run details' })
  findOne(
    @Req() req: Request & { user: { id: string } },
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.analysisRunService.findOne(req.user.id, id);
  }
}
