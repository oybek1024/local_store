import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsDate,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { SortOrder } from '../enums';
import { convertArrayQuery } from '../utils';

export class PaginationDto {
  @Transform(({ value }) => parseInt(value))
  @ApiProperty({
    required: false,
    default: 1,
    description: 'Page number',
  })
  @IsOptional()
  @IsInt({ message: 'Page number must be an integer' })
  @Min(1)
  page: number = 1;

  @Transform(({ value }) => parseInt(value))
  @ApiProperty({
    required: false,
    default: 10,
    description: 'Page size',
  })
  @IsOptional()
  @IsInt({ message: 'Page size must be an integer' })
  @Min(1)
  @Max(100)
  pageSize: number = 10;

  @Transform(({ value }) => new Date(value))
  @ApiProperty({
    required: false,
    description: 'Start date (YYYY-MM-DD)',
  })
  @IsOptional()
  @IsDate({ message: 'Start date must be a date' })
  startDate: string;

  @Transform(({ value }) => new Date(value))
  @ApiProperty({
    required: false,
    description: 'End date (YYYY-MM-DD)',
  })
  @IsOptional()
  @IsDate({ message: 'End date must be a date' })
  endDate: string;

  @Transform(convertArrayQuery as unknown as any)
  @ApiProperty({
    required: false,
    default: [],
    description: 'Relations',
    isArray: true,
    type: String,
  })
  @IsOptional()
  @IsArray({ message: 'Relations must be an array' })
  @IsString({ message: 'Relation must be a string', each: true })
  relations: Array<string> = [];

  @ApiProperty({
    required: false,
    default: 'id',
    description: 'Order by',
  })
  @IsOptional()
  @IsString({ message: 'Sort by must be a string' })
  orderBy: string = 'id';

  @ApiProperty({
    required: false,
    default: 'ASC',
    description: 'Order direction',
    enum: SortOrder,
  })
  @IsOptional()
  @IsEnum(SortOrder, { message: 'Sort direction must be ASC or DESC' })
  sortBy: SortOrder = SortOrder.ASC;
}

export class PaginationResult<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}
