import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ExperienceLevel } from '../enums/experience-level.enum';
import { CreatorGoal } from '../enums/creator-goal.enum';

export class CreateCreatorProfileDto {
  @ApiProperty({ example: 'Mohammad' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  displayName: string;

  @ApiProperty({ enum: ExperienceLevel, example: ExperienceLevel.BEGINNER })
  @IsEnum(ExperienceLevel)
  experienceLevel: ExperienceLevel;

  @ApiProperty({ enum: CreatorGoal, example: CreatorGoal.FOLLOWER_GROWTH })
  @IsEnum(CreatorGoal)
  primaryGoal: CreatorGoal;

  @ApiProperty({ example: 'Technology' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  niche: string;
}
