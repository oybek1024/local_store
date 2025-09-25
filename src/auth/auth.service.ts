import { JwtService } from "@nestjs/jwt";
import { AuthDto } from "@/auth/dto";
import { BadRequestException, Inject } from "@nestjs/common";
import { hashCompare } from "@/utils";
import { UsersCoreService } from "@api/users/core.service";
import { User } from "@api/users/entities/user.entity";
import { UpdateUserDto } from "@api/users/dto/update-user.dto";

export class AuthService {
  constructor(
    @Inject(UsersCoreService)
    private readonly usersService: UsersCoreService,
    private readonly jwtService: JwtService,
  ) {}

  async login({ username, password }: AuthDto) {
    const user = await this.usersService.findByUsername(username);

    if (!user) {
      throw new BadRequestException("username or password incorrect");
    }

    const isPasswordValid = await hashCompare(password, user.password);

    if (!isPasswordValid) {
      throw new BadRequestException("username or password incorrect");
    }

    const payload = { id: user.id };
    return {
      token: await this.jwtService.signAsync(payload),
    };
  }

  async meUpdate(user: User, data: UpdateUserDto) {
    if (data) {
      throw new BadRequestException("You can not update roles");
    }
    // return await this.usersService.update(user.id, data);
  }
}
