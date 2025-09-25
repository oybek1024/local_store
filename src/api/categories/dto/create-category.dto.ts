import { IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateCategoryDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: "Category ru" })
  name_ru: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: "Category uz" })
  name_uz: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: "Category desc ru" })
  description_ru: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: "Category desc uz" })
  description_uz: string;

  @IsOptional()
  @IsInt()
  @ApiProperty({ example: 1 })
  parent: number;
}
