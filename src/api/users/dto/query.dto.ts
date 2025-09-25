import { Transform } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class CustomQueryDto {
  @Transform(({ value }) => value.trim())
  @ApiProperty({
    required: false,
    description: "Name of user",
  })
  @IsString()
  @IsOptional()
  name: string = "";

  @Transform(({ value }) => value.trim())
  @ApiProperty({
    required: false,
    description: "Phone of user",
  })
  @IsString()
  @IsOptional()
  phone: string = "";
}
