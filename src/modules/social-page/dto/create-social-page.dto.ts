import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
} from 'class-validator';

import { SocialPlatform } from '../entities/social-page.entity';

export class CreateSocialPageDto {
  @IsEnum(SocialPlatform)
  platform: SocialPlatform;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  @Matches(/^[a-zA-Z0-9._]+$/, {
    message: 'Username contains invalid characters',
  })
  username: string;

  @IsOptional()
  @IsString()
  @Length(1, 150)
  title?: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  niche: string;
}
