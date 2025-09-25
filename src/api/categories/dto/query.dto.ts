import { Transform } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsOptional, IsString } from "class-validator";

export class QueryDto {
  @Transform(({ value }) => value.trim())
  @ApiProperty({
    required: false,
    description: "Name of category",
  })
  @IsString()
  @IsOptional()
  name: string = "";

  @Transform(({ value }) => +value)
  @ApiProperty({
    required: false,
    description: "Parent Category",
  })
  @IsInt()
  @IsOptional()
  parent: number;
}
