import { Transform, Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsEnum, IsOptional, IsString } from "class-validator";
import { OrganizationType } from "@/enums";

export class CustomQueryDto {
  @Transform(({ value }) => value.trim())
  @ApiProperty({
    required: false,
    description: "Name of organization",
  })
  @IsString()
  @IsOptional()
  name: string = "";

  @Transform(({ value }) => value.trim())
  @ApiProperty({
    required: false,
    description: "INN of organization",
  })
  @IsString()
  @IsOptional()
  inn: string = "";

  @ApiProperty({
    required: false,
    description: "Type of organization",
    enum: OrganizationType,
  })
  @IsOptional()
  @IsEnum(OrganizationType, { message: "type must be a valid enum value" })
  type: OrganizationType;

  @ApiProperty({
    required: false,
    example: true,
  })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  verified?: boolean;
}
