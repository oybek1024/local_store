import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { PaginationDto, PaginationResult } from "@/types/pagination.dto";
import { CustomQueryDto } from "@api/users/dto/query.dto";
import { User } from "@api/users/entities/user.entity";
import { formatPaginationResult, getPaginationOptions } from "@/common";
import { ILike } from "typeorm";
import { UsersCoreService } from "@api/users/core.service";
import { hashGenerator } from "@/utils";

@Injectable()
export class UsersService {
  constructor(private readonly coreUserService: UsersCoreService) {}

  async create(createUserDto: CreateUserDto) {
    await this.coreUserService.checkUnique(createUserDto.username);
    return this.coreUserService.create(createUserDto);
  }

  async findAll(
    query: PaginationDto,
    customQuery: CustomQueryDto,
  ): Promise<PaginationResult<User>> {
    const options = getPaginationOptions<User>(query, {
      where: [
        {
          firstName: ILike(`%${customQuery.name}%`),
          phone: ILike(`%${customQuery.phone}%`),
        },
        {
          lastName: ILike(`%${customQuery.name}%`),
          phone: ILike(`%${customQuery.phone}%`),
        },
      ],
    });
    const [data, total] = await this.coreUserService.findAndCount(options);
    return formatPaginationResult<User>(data, total, query);
  }

  async update(id: number, data: UpdateUserDto) {
    const user = await this.coreUserService.findOne(id);
    data.username && (await this.coreUserService.checkUnique(data.username));
    if (data.password) {
      user.password = await hashGenerator(data.password);
      delete data.password;
    }

    user.updatedAt = new Date();

    Object.assign(user, data);

    return await this.coreUserService.update(id, user);
  }

  async remove(id: number) {
    return this.coreUserService.remove(id);
  }
}
