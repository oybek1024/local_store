import { IsNotEmpty } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class AuthDto {
  @IsNotEmpty()
  @ApiProperty({ example: "johndoe" })
  username: string;

  @IsNotEmpty()
  @ApiProperty({ example: "john123" })
  password: string;
}
