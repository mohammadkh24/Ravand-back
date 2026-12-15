import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, MaxLength } from 'class-validator';

export class UpdateUserDto {
  @ApiPropertyOptional({
    example: 'new@example.com',
    description: 'New user email',
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email?: string;
}
