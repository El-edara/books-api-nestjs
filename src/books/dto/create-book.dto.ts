import {
  IsOptional,
  IsString,
  Length,
  MaxLength,
  IsNotEmpty,
} from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  @Length(3, 100, { message: 'Title must be between 3 and 100 characters' })
  title: string;

  @IsString()
  @IsNotEmpty()
  @Length(3, 50, { message: 'Author must be between 3 and 50 characters' })
  author: string;

  @IsOptional()
  @IsString()
  @MaxLength(200, { message: 'Description cannot exceed 200 characters' })
  description?: string;
}
