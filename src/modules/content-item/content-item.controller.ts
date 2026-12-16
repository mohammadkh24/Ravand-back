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
import { Request } from 'express';

import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';

import { ContentItemService } from './content-item.service';
import { CreateContentItemDto } from './dto/create-content-item.dto';
import { UpdateContentItemDto } from './dto/update-content-item.dto';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
  };
}

@ApiTags('Content Items')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('content-items')
export class ContentItemController {
  constructor(private readonly contentItemService: ContentItemService) {}

  @Post()
  @ApiOperation({ summary: 'Create content item' })
  create(@Req() req: AuthenticatedRequest, @Body() dto: CreateContentItemDto) {
    return this.contentItemService.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all content items of authenticated user' })
  findAll(@Req() req: AuthenticatedRequest) {
    return this.contentItemService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get content item by ID' })
  findOne(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.contentItemService.findOne(req.user.id, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update content item' })
  update(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateContentItemDto,
  ) {
    return this.contentItemService.update(req.user.id, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete content item' })
  remove(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.contentItemService.remove(req.user.id, id);
  }
}
