import { Injectable } from '@nestjs/common';
import { CreateCreatorProfileDto } from './dto/create-creator-profile.dto';
import { UpdateCreatorProfileDto } from './dto/update-creator-profile.dto';

@Injectable()
export class CreatorProfileService {
  create(createCreatorProfileDto: CreateCreatorProfileDto) {
    return 'This action adds a new creatorProfile';
  }

  findAll() {
    return `This action returns all creatorProfile`;
  }

  findOne(id: number) {
    return `This action returns a #${id} creatorProfile`;
  }

  update(id: number, updateCreatorProfileDto: UpdateCreatorProfileDto) {
    return `This action updates a #${id} creatorProfile`;
  }

  remove(id: number) {
    return `This action removes a #${id} creatorProfile`;
  }
}
