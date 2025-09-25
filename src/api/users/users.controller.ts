import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  Put,
} from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { PaginationDto, PaginationResult } from "@/types/pagination.dto";
import { CustomQueryDto } from "@api/users/dto/query.dto";
import { UsersCoreService } from "@api/users/core.service";

@Controller("users")
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly userCoreService: UsersCoreService,
  ) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  async findAll(
    @Query() customQuery: CustomQueryDto,
    @Query() paginationQuery: PaginationDto,
  ): Promise<PaginationResult<any>> {
    return this.usersService.findAll(paginationQuery, customQuery);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.userCoreService.findOne(+id);
  }

  @Put(":id")
  update(@Param("id") id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.usersService.remove(+id);
  }
}
