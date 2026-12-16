import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { PageSnapshotService } from './page-snapshot.service';
import { CreatePageSnapshotDto } from './dto/create-page-snapshot.dto';
import { UpdatePageSnapshotDto } from './dto/update-page-snapshot.dto';

import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Page Snapshot')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('page-snapshots')
export class PageSnapshotController {
  constructor(private readonly pageSnapshotService: PageSnapshotService) {}

  @Post()
  @ApiOperation({ summary: 'Create a page snapshot' })
  create(
    @Req() req: { user: { id: string } },
    @Body() dto: CreatePageSnapshotDto,
  ) {
    return this.pageSnapshotService.create(req.user.id, dto);
  }

  @Get('social-page/:socialPageId')
  @ApiOperation({ summary: 'Get all snapshots of a social page' })
  findAll(
    @Req() req: { user: { id: string } },
    @Param('socialPageId', ParseUUIDPipe) socialPageId: string,
  ) {
    return this.pageSnapshotService.findAll(req.user.id, socialPageId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a page snapshot by ID' })
  findOne(
    @Req() req: { user: { id: string } },
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.pageSnapshotService.findOne(req.user.id, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a page snapshot' })
  update(
    @Req() req: { user: { id: string } },
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdatePageSnapshotDto,
  ) {
    return this.pageSnapshotService.update(req.user.id, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a page snapshot' })
  remove(
    @Req() req: { user: { id: string } },
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.pageSnapshotService.remove(req.user.id, id);
  }
}
