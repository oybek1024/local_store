import { FindManyOptions } from "typeorm";
import { PaginationDto, PaginationResult } from "@/types/pagination.dto";
import { setDateFilter } from "@/utils";

export function getPaginationOptions<T>(
  query: PaginationDto,
  customOptions: FindManyOptions<T> = {},
  removeDeleted: boolean = false,
): FindManyOptions<T> {
  return {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    order: { [query.orderBy]: query.sortBy },
    skip: (query.page - 1) * query.pageSize,
    take: query.pageSize,
    relations: query.relations,
    select: customOptions.select,
    where: setDateFilter(customOptions.where, query, removeDeleted),
  };
}

export function formatPaginationResult<T>(
  data: T[],
  total: number,
  query: PaginationDto,
): PaginationResult<T> {
  return {
    data,
    pagination: {
      page: query.page,
      pageSize: query.pageSize,
      pageCount: Math.ceil(total / query.pageSize),
      total,
    },
  };
}
