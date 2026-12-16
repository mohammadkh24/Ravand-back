
import {
    IsEnum,
    IsNotEmpty,
    IsOptional,
    IsString,
    Length,
    Matches,
  } from 'class-validator';
  import {
    ApiProperty,
    ApiPropertyOptional,
  } from '@nestjs/swagger';
  
  import { SocialPlatform } from '../entities/social-page.entity';
  
  export class CreateSocialPageDto {
    @ApiProperty({
      enum: SocialPlatform,
      example: SocialPlatform.INSTAGRAM,
      description: 'Social media platform',
    })
    @IsEnum(SocialPlatform)
    platform: SocialPlatform;
  
    @ApiProperty({
      example: 'ravand_official',
      description: 'Social media username',
      minLength: 1,
      maxLength: 100,
    })
    @IsString()
    @IsNotEmpty()
    @Length(1, 100)
    @Matches(/^[a-zA-Z0-9._]+$/, {
      message: 'Username contains invalid characters',
    })
    username: string;
  
    @ApiPropertyOptional({
      example: 'RAVAND Official',
      description: 'Social page title',
      maxLength: 150,
    })
    @IsOptional()
    @IsString()
    @Length(1, 150)
    title?: string;
  
    @ApiProperty({
      example: 'Technology',
      description: 'Content niche of the social page',
      minLength: 1,
      maxLength: 100,
    })
    @IsString()
    @IsNotEmpty()
    @Length(1, 100)
    niche: string;
  }
  