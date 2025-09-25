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
import { CategoriesService } from "./categories.service";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { UpdateCategoryDto } from "./dto/update-category.dto";
import { QueryDto } from "./dto/query.dto";
import { PaginationDto, PaginationResult } from "@/types/pagination.dto";
import { Category } from "@api/categories/entities/category.entity";

@Controller("categories")
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  create(@Body() data: CreateCategoryDto) {
    return this.categoriesService.create(data);
  }

  @Get()
  findAll(
    @Query() customQuery: QueryDto,
    @Query() paginationQuery: PaginationDto,
  ): Promise<PaginationResult<Category>> {
    return this.categoriesService.findAll(paginationQuery, customQuery);
  }

  @Get("tree")
  getTree(@Query() customQuery: QueryDto) {
    return this.categoriesService.getTree(customQuery);
  }

  @Get("one/:id")
  findOne(@Param("id") id: string) {
    return this.categoriesService.findOne(+id);
  }

  @Put(":id")
  update(
    @Param("id") id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    return this.categoriesService.update(+id, updateCategoryDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.categoriesService.remove(+id);
  }
}
