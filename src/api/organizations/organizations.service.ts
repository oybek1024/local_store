import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateOrganizationDto } from "./dto/create-organization.dto";
import { UpdateOrganizationDto } from "./dto/update-organization.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { Organization } from "@api/organizations/entities/organization.entity";
import { PaginationDto, PaginationResult } from "@/types/pagination.dto";
import { CustomQueryDto } from "./dto/query.dto";
import { formatPaginationResult, getPaginationOptions } from "@/common";
import { UsersCoreService } from "@api/users/core.service";

@Injectable()
export class OrganizationsService {
  constructor(
    @InjectRepository(Organization)
    private readonly repository: Repository<Organization>,
    private readonly usersService: UsersCoreService,
  ) {}

  async create(data: CreateOrganizationDto) {
    const user = await this.usersService.findOne(data.owner);
    return await this.repository.save(
      this.repository.create({
        ...data,
        owner: user,
      }),
    );
  }

  async findAll(
    query: PaginationDto,
    customQuery: CustomQueryDto,
  ): Promise<PaginationResult<Organization>> {
    const options = getPaginationOptions<Organization>(query, {
      where: {
        name: ILike(`%${customQuery.name}%`),
        inn: ILike(`%${customQuery.inn}%`),
        verified: customQuery.verified,
        type: customQuery.type,
      },
    });
    const [data, total] = await this.repository.findAndCount(options);
    return formatPaginationResult<Organization>(data, total, query);
  }

  async findOne(id: number): Promise<Organization> {
    const item = await this.repository.findOne({
      where: { id },
    });
    if (!item) {
      throw new NotFoundException(`Organization id ${id} not found`);
    }

    return item;
  }

  async update(id: number, data: UpdateOrganizationDto) {
    const item = await this.findOne(id);
    item.updatedAt = new Date();
    Object.assign(item, data);
    return await this.repository.update(id, item);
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
