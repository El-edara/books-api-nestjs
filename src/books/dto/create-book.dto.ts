import { IsOptional, IsString } from 'class-validator';

export class CreateBookDto {
  @IsString()
  title: string;

  @IsString()
  auther: string;

  @IsOptional()
  @IsString()
  description: string;
}
