import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { UpdateCategoryDto } from "./dto/update-category.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { Category } from "@api/categories/entities/category.entity";
import { PaginationDto, PaginationResult } from "@/types/pagination.dto";
import { QueryDto } from "./dto/query.dto";
import { formatPaginationResult, getPaginationOptions } from "@/common";

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly repository: Repository<Category>,
  ) {}

  async create(data: CreateCategoryDto) {
    const parent = data.parent && (await this.findOne(data.parent));
    return await this.repository.save(
      this.repository.create({
        ...data,
        parent,
      }),
    );
  }

  async getTree(query: QueryDto) {
    const all = await this.repository.find({
      relations: { parent: true },
      where: [
        {
          isDeleted: false,
          name_uz: ILike(`%${query.name}%`),
        },
        {
          isDeleted: false,
          name_ru: ILike(`%${query.name}%`),
        },
      ],
    });

    console.log(all);

    type CatNode = Category & { children: CatNode[] };

    const byId = new Map<number, CatNode>();
    for (const c of all) byId.set(c.id, Object.assign(c, { children: [] }));

    for (const c of byId.values()) {
      const p = c.parent?.id ? byId.get(c.parent.id) : undefined;
      if (p) p.children.push(c);
    }

    return [...byId.values()].filter((c) => !c.parent);
  }

  async findAll(
    query: PaginationDto,
    customQuery: QueryDto,
  ): Promise<PaginationResult<Category>> {
    const options = getPaginationOptions<Category>(query, {
      where: [
        {
          parent: { id: customQuery.parent },
          name_ru: ILike(`%${customQuery.name}%`),
        },
        {
          parent: { id: customQuery.parent },
          name_uz: ILike(`%${customQuery.name}%`),
        },
      ],
    });
    const [data, total] = await this.repository.findAndCount(options);
    return formatPaginationResult<Category>(data, total, query);
  }

  async findOne(id: number): Promise<Category> {
    const item = await this.repository.findOne({
      where: { id },
    });
    if (!item) {
      throw new NotFoundException(`Category id ${id} not found`);
    }

    return item;
  }

  async update(id: number, data: UpdateCategoryDto) {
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
