import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Like, Repository } from "typeorm";
import { File } from "./entities/file.entity";
import * as fs from "node:fs";
import { basename, extname } from "path";
import { PaginationDto, PaginationResult } from "@/types/pagination.dto";
import { formatPaginationResult, getPaginationOptions } from "@/common";

interface FileProps {
  type: string;
  field: string;
}

const getFileName = (file: Express.Multer.File): string => {
  console.log(file);
  return Buffer.from(
    basename(file.path, extname(file.originalname)).replaceAll(" ", "_"),
    "latin1",
  ).toString("utf-8");
};

@Injectable()
export class FilesService {
  constructor(
    @InjectRepository(File)
    private readonly repository: Repository<File>,
  ) {}

  async saveFile(file: Express.Multer.File): Promise<File> {
    return await this.repository.save(
      this.repository.create({
        name: getFileName(file),
        filename: file.filename,
        path: file.path,
        type: file.mimetype,
        size: file.size,
      }),
    );
  }

  async findAll(query: PaginationDto): Promise<PaginationResult<File>> {
    const options = getPaginationOptions<File>(query, {}, true);
    const [data, total] = await this.repository.findAndCount(options);
    return formatPaginationResult<File>(data, total, query);
  }

  async findOne(id: number, props?: FileProps): Promise<File> {
    const file = await this.repository.findOne({
      where: { id, type: Like(`%${props?.type || ""}%`) },
    });
    if (!file)
      throw new NotFoundException(
        `${props.field || "file"} id ${id} not found`,
      );

    return file;
  }

  async remove(id: number) {
    const file = await this.findOne(id);

    if (!file) {
      throw new BadRequestException(`File with id ${id} not found`);
    }

    fs.unlink(file.path, (err) => {
      if (err) {
        throw new BadRequestException(`Error deleting file with id ${id}`);
      } else {
        console.log(
          `\x1b[32m\x1b[1mFile with id ${id} deleted successfully!\x1b[0m`,
        );
      }
    });

    return "File deleted successfully!";
  }
}
