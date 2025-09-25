import { Body, Controller, Get, Post, Put, Req } from "@nestjs/common";
import { AuthDto } from "./dto";
import { ApiBearerAuth } from "@nestjs/swagger";
import { UserDecorator } from "@/decorators/user.decorator";
import { AuthService } from "@/auth/auth.service";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  async login(@Body() authDto: AuthDto) {
    return this.authService.login(authDto);
  }

  @Get("me")
  @ApiBearerAuth()
  @UserDecorator()
  async me(@Req() req: any) {
    return req.user;
  }

  @Put("me")
  @ApiBearerAuth()
  @UserDecorator()
  async meUpdate(@Req() req: any) {
    return req.user;
  }
}
