import { Transform, Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsInt, IsOptional, IsString } from "class-validator";

export class QueryDto {
  @Transform(({ value }) => value.trim())
  @ApiProperty({
    required: false,
    description: "Name of product",
  })
  @IsString()
  @IsOptional()
  name: string = "";

  @Transform(({ value }) => +value)
  @ApiProperty({
    required: false,
    description: "Category",
  })
  @IsInt()
  @IsOptional()
  category: number;

  @Transform(({ value }) => +value)
  @ApiProperty({
    required: false,
    description: "Supplier",
  })
  @IsInt()
  @IsOptional()
  supplier: number;

  @Transform(({ value }) => +value)
  @ApiProperty({
    required: false,
    description: "Price from",
  })
  @IsInt()
  @IsOptional()
  priceFrom: number;

  @Transform(({ value }) => +value)
  @ApiProperty({
    required: false,
    description: "Price to",
  })
  @IsInt()
  @IsOptional()
  priceTo: number;

  @ApiProperty({
    required: false,
    example: true,
  })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  published?: boolean;
}
