import {
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";

export class CreateProductDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ default: "Product ru" })
  name_ru: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ default: "Product uz" })
  name_uz: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ default: "Product desc ru" })
  description_ru: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ default: "Product desc uz" })
  description_uz: string;

  @IsNotEmpty()
  @IsInt()
  @ApiProperty({ default: 1 })
  category: number;

  @IsNotEmpty()
  @IsInt()
  @ApiProperty({ default: 1 })
  supplier: number;

  @IsNotEmpty()
  @IsInt()
  @ApiProperty({ default: 1 })
  mainImage: number;

  @IsOptional()
  @IsArray({ message: "gallery must be an array" })
  @ApiProperty({
    required: false,
    default: [1],
    description: "Gallery of product",
  })
  gallery: number[];

  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  @ApiProperty({
    required: false,
    default: false,
  })
  published: boolean;
}
