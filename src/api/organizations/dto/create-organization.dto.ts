import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  ValidateNested,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { OrganizationType } from "@/enums";
import { Transform, Type } from "class-transformer";

class LocationDto {
  @IsNumber()
  lat: number;

  @IsNumber()
  long: number;
}

export class CreateOrganizationDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: "Apple Inc" })
  name: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: "1000012001" })
  inn: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: "Main products" })
  category: string;

  @Transform(({ value }) => !!value)
  @IsOptional()
  @IsBoolean()
  @ApiProperty({ example: true })
  verified: boolean;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: "Tashkent, Street, NA 8" })
  address: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: "Tashkent, Street, NA 8" })
  lawAddress: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => LocationDto)
  @ApiProperty({
    example: {
      lat: 41.22323,
      long: 41.22323,
    },
  })
  location: LocationDto;

  @ApiProperty({
    type: [String],
    required: false,
    description: "List of Uzbekistan phone numbers",
    example: ["998901234567", "998931112233"],
  })
  @IsOptional()
  @IsArray()
  @Matches(/^998\d{9}$/, {
    each: true,
    message:
      "Each contact must be a valid Uzbekistan phone number (e.g. 998 xx xxx xx xx)",
  })
  contacts?: string[];

  @IsOptional()
  @IsEnum(OrganizationType, {
    each: true,
    message: "Type values must be: supplier, consumer",
  })
  @ApiProperty({ example: OrganizationType.CONSUMER })
  type: OrganizationType;

  @IsNotEmpty()
  @IsInt()
  @ApiProperty({ example: 1 })
  owner: number;
}
