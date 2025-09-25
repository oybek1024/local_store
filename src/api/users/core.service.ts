import { User } from "@api/users/entities/user.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { FindManyOptions, Repository } from "typeorm";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { UpdateUserDto } from "@api/users/dto/update-user.dto";
import { CreateUserDto } from "@api/users/dto/create-user.dto";
import { hashGenerator } from "@/utils";

export class UsersCoreService {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
  ) {}

  async findOne(id: number): Promise<User> {
    const user = await this.repository.findOne({
      where: { id },
    });
    if (!user) {
      throw new NotFoundException(`User id ${id} not found`);
    }

    return user;
  }

  async meUpdate(id: number, updateUserDto: UpdateUserDto) {
    console.log(id, updateUserDto);
  }

  async findAndCount(options: FindManyOptions<User>) {
    return await this.repository.findAndCount(options);
  }

  async findByUsername(username: string) {
    return await this.repository.findOne({
      where: { username },
    });
  }

  async checkUnique(username: string) {
    const user = await this.repository.findOne({
      where: { username },
    });
    if (user) {
      throw new ConflictException(`User ${username} already exist`);
    }
  }

  async create(data: CreateUserDto) {
    data.password = await hashGenerator(data.password);
    return await this.repository.save(
      this.repository.create({
        ...data,
        avatar: null,
      }),
    );
  }

  async update(id: number, user: User): Promise<User> {
    await this.repository.update(id, user);
    return await this.findOne(id);
  }

  async remove(id: number) {
    const item = await this.findOne(id);
    await this.repository.update(id, {
      deletedAt: new Date(),
      isDeleted: true,
    });
    return item;
  }
}
