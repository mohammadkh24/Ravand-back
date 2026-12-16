import {
  Body,
  Controller,
  Delete,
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

import { ContentMetricSnapshotService } from './content-metric-snapshot.service';
import { CreateContentMetricSnapshotDto } from './dto/create-content-metric-snapshot.dto';
import { UpdateContentMetricSnapshotDto } from './dto/update-content-metric-snapshot.dto';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
  };
}

@ApiTags('Content Metric Snapshots')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('content-metric-snapshots')
export class ContentMetricSnapshotController {
  constructor(
    private readonly contentMetricSnapshotService: ContentMetricSnapshotService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create content metric snapshot' })
  create(
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreateContentMetricSnapshotDto,
  ) {
    return this.contentMetricSnapshotService.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get content metric snapshots' })
  findAll(
    @Req() req: AuthenticatedRequest,
    @Query('contentItemId', ParseUUIDPipe) contentItemId: string,
  ) {
    return this.contentMetricSnapshotService.findAll(
      req.user.id,
      contentItemId,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get content metric snapshot by ID' })
  findOne(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.contentMetricSnapshotService.findOne(req.user.id, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update content metric snapshot' })
  update(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateContentMetricSnapshotDto,
  ) {
    return this.contentMetricSnapshotService.update(req.user.id, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete content metric snapshot' })
  remove(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.contentMetricSnapshotService.remove(req.user.id, id);
  }
}
