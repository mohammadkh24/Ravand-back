import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CreatorProfileService } from './creator-profile.service';
import { CreateCreatorProfileDto } from './dto/create-creator-profile.dto';
import { UpdateCreatorProfileDto } from './dto/update-creator-profile.dto';

@Controller('creator-profile')
export class CreatorProfileController {
  constructor(private readonly creatorProfileService: CreatorProfileService) {}

  // @Post()
  // create(@Body() createCreatorProfileDto: CreateCreatorProfileDto) {
  //   return this.creatorProfileService.create(createCreatorProfileDto);
  // }

  // @Get()
  // findAll() {
  //   return this.creatorProfileService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.creatorProfileService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateCreatorProfileDto: UpdateCreatorProfileDto) {
  //   return this.creatorProfileService.update(+id, updateCreatorProfileDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.creatorProfileService.remove(+id);
  // }
}
