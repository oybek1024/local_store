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
import { OrganizationsService } from "./organizations.service";
import { CreateOrganizationDto } from "./dto/create-organization.dto";
import { UpdateOrganizationDto } from "./dto/update-organization.dto";
import { CustomQueryDto } from "./dto/query.dto";
import { PaginationDto, PaginationResult } from "@/types/pagination.dto";
import { Organization } from "@api/organizations/entities/organization.entity";
import { ApiBearerAuth } from "@nestjs/swagger";
import { RoleEnabled } from "@/decorators/role.decorator";
import { Roles } from "@/enums";

@ApiBearerAuth()
@Controller("organizations")
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @RoleEnabled(Roles.ADMIN)
  @Post()
  create(@Body() createOrganizationDto: CreateOrganizationDto) {
    return this.organizationsService.create(createOrganizationDto);
  }

  @RoleEnabled()
  @Get()
  async findAll(
    @Query() customQuery: CustomQueryDto,
    @Query() paginationQuery: PaginationDto,
  ): Promise<PaginationResult<Organization>> {
    return this.organizationsService.findAll(paginationQuery, customQuery);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.organizationsService.findOne(+id);
  }

  @Put(":id")
  update(
    @Param("id") id: string,
    @Body() updateOrganizationDto: UpdateOrganizationDto,
  ) {
    return this.organizationsService.update(+id, updateOrganizationDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.organizationsService.remove(+id);
  }
}
