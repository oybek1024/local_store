import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { PaginationDto, PaginationResult } from "@/types/pagination.dto";
import { QueryDto } from "./dto/query.dto";
import { formatPaginationResult, getPaginationOptions } from "@/common";
import {
  Between,
  ILike,
  LessThanOrEqual,
  MoreThanOrEqual,
  Repository,
} from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Product } from "@api/products/entities/product.entity";

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly repository: Repository<Product>,
  ) {}

  create(createProductDto: CreateProductDto) {
    return "This action adds a new product";
  }

  async findAll(
    query: PaginationDto,
    customQuery: QueryDto,
  ): Promise<PaginationResult<Product>> {
    const options = getPaginationOptions<Product>(query, {
      where: ["uz", "ru"].map((e) => {
        const base = {
          isDeleted: false,
          [`name_${e}`]: ILike(`%${customQuery.name}%`),
          category: { id: customQuery.category },
          supplier: { id: customQuery.supplier },
          published: customQuery.published,
        };
        if (customQuery.priceFrom && customQuery.priceTo) {
          return {
            ...base,
            price: Between(customQuery.priceFrom, customQuery.priceTo),
          };
        }
        if (customQuery.priceFrom) {
          return { ...base, price: MoreThanOrEqual(customQuery.priceFrom) };
        }
        if (customQuery.priceTo) {
          return { ...base, price: LessThanOrEqual(customQuery.priceTo) };
        }
        return base;
      }),
    });
    const [data, total] = await this.repository.findAndCount(options);
    return formatPaginationResult<Product>(data, total, query);
  }

  async findOne(id: number): Promise<Product> {
    const item = await this.repository.findOne({
      where: { id },
    });
    if (!item) {
      throw new NotFoundException(`Product id ${id} not found`);
    }

    return item;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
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
