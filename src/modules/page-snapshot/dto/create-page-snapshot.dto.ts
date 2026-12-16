import { IsInt, IsNotEmpty, IsUUID, Min } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreatePageSnapshotDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Social page ID',
  })
  @IsUUID()
  @IsNotEmpty()
  socialPageId: string;

  @ApiProperty({ example: 12500 })
  @IsInt()
  @Min(0)
  followersCount: number;

  @ApiProperty({ example: 850 })
  @IsInt()
  @Min(0)
  followingCount: number;

  @ApiProperty({ example: 120 })
  @IsInt()
  @Min(0)
  postsCount: number;

  @ApiProperty({ example: 450 })
  @IsInt()
  @Min(0)
  averageLikes: number;

  @ApiProperty({ example: 35 })
  @IsInt()
  @Min(0)
  averageComments: number;
}
