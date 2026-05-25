import {
  IsPositive,
  IsNotEmpty,
  IsISO8601,
  IsString,
  IsOptional,
  MaxLength,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateExpenseDto {
  @IsNumber()
  @IsPositive({ message: 'Amount must be a positive number' })
  @Type(() => Number)
  amount: number;

  @IsString()
  @IsNotEmpty({ message: 'Category cannot be empty' })
  @MaxLength(100)
  category: string;

  @IsISO8601({}, { message: 'Date must be a valid ISO 8601 date string (e.g. 2024-05-24)' })
  date: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}
