import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreateAnalysisRunDto {
  @ApiProperty({
    description: 'ID of the social page to analyze',
    example: 'a1b2c3d4-e5f6-7890-abcd-123456789012',
  })
  @IsUUID()
  @IsNotEmpty()
  socialPageId: string;
}
