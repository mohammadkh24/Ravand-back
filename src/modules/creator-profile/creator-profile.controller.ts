import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';

import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CreatorProfileService } from './creator-profile.service';
import { CreateCreatorProfileDto } from './dto/create-creator-profile.dto';
import { UpdateCreatorProfileDto } from './dto/update-creator-profile.dto';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
  };
}

@ApiTags('Creator Profile')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('creator-profiles')
export class CreatorProfileController {
  constructor(private readonly creatorProfileService: CreatorProfileService) {}

  @Post()
  @ApiOperation({ summary: 'Create creator profile' })
  create(
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreateCreatorProfileDto,
  ) {
    return this.creatorProfileService.create(req.user.id, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get authenticated user creator profile' })
  findOne(@Req() req: AuthenticatedRequest) {
    return this.creatorProfileService.findOne(req.user.id);
  }

  @Patch()
  @ApiOperation({ summary: 'Update creator profile' })
  update(
    @Req() req: AuthenticatedRequest,
    @Body() dto: UpdateCreatorProfileDto,
  ) {
    return this.creatorProfileService.update(req.user.id, dto);
  }

  @Delete()
  @ApiOperation({ summary: 'Delete creator profile' })
  remove(@Req() req: AuthenticatedRequest) {
    return this.creatorProfileService.remove(req.user.id);
  }
}
