
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';

import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { SocialPageService } from './social-page.service';
import { CreateSocialPageDto } from './dto/create-social-page.dto';
import { UpdateSocialPageDto } from './dto/update-social-page.dto';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
  };
}

@ApiTags('Social Page')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('social-pages')
export class SocialPageController {
  constructor(private readonly socialPageService: SocialPageService) {}

  @Post()
  @ApiOperation({ summary: 'Create social page' })
  create(
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreateSocialPageDto,
  ) {
    return this.socialPageService.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get authenticated user social pages' })
  findAll(@Req() req: AuthenticatedRequest) {
    return this.socialPageService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get social page by ID' })
  findOne(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
  ) {
    return this.socialPageService.findOne(req.user.id, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update social page' })
  update(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
    @Body() dto: UpdateSocialPageDto,
  ) {
    return this.socialPageService.update(req.user.id, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete social page' })
  remove(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
  ) {
    return this.socialPageService.remove(req.user.id, id);
  }
}
