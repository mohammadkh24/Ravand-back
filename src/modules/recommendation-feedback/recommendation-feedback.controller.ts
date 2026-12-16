import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';

import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CreateRecommendationFeedbackDto } from './dto/create-recommendation-feedback.dto';
import { UpdateRecommendationFeedbackDto } from './dto/update-recommendation-feedback.dto';
import { RecommendationFeedbackService } from './recommendation-feedback.service';

@Controller('recommendation-feedbacks')
@ApiTags('Recommendation Feedbacks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class RecommendationFeedbackController {
  constructor(
    private readonly recommendationFeedbackService: RecommendationFeedbackService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Create recommendation feedback',
  })
  create(
    @Req() req: Request & { user: { id: string } },
    @Body() dto: CreateRecommendationFeedbackDto,
  ) {
    return this.recommendationFeedbackService.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get feedback of a recommendation',
  })
  findAll(
    @Req() req: Request & { user: { id: string } },
    @Query('recommendationId', ParseUUIDPipe)
    recommendationId: string,
  ) {
    return this.recommendationFeedbackService.findAll(
      req.user.id,
      recommendationId,
    );
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get recommendation feedback details',
  })
  findOne(
    @Req() req: Request & { user: { id: string } },
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.recommendationFeedbackService.findOne(req.user.id, id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update recommendation feedback',
  })
  update(
    @Req() req: Request & { user: { id: string } },
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateRecommendationFeedbackDto,
  ) {
    return this.recommendationFeedbackService.update(req.user.id, id, dto);
  }
}
