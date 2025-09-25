import {
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MinLength,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { Roles } from "@/enums";

export class CreateUserDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ example: "John" })
  firstName: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: "Doe" })
  lastName: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(5)
  @ApiProperty({ example: "johndoe" })
  username: string;

  @IsOptional()
  @IsString()
  @Matches(/^998\d{9}$/, {
    message:
      "Each contact must be a valid Uzbekistan phone number (e.g. 998901234567)",
  })
  @ApiProperty({
    required: false,
    example: "998901234567",
  })
  phone: string;

  @IsOptional()
  @IsString()
  @IsEmail()
  @ApiProperty({ example: "johndoe@gmail.com" })
  email: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  @ApiProperty({ example: "john123" })
  password: string;

  @IsOptional()
  @IsEnum(Roles, {
    each: true,
    message: "Role values must be: supplier, consumer",
  })
  @ApiProperty({ example: Roles.CONSUMER })
  role: Roles;

  @IsOptional()
  @IsInt()
  @ApiProperty({ example: 1 })
  avatar: number;
}
