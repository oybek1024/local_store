import {
  Controller,
  Get,
  Post,
  Param,
  Delete,
  UploadedFile,
  UseInterceptors,
  Query,
} from "@nestjs/common";
import { Roles } from "@/enums";
import { typeSizes } from "@/constants";
import { File } from "./entities/file.entity";
import { FilesService } from "./files.service";
import { ApiBearerAuth, ApiBody, ApiConsumes } from "@nestjs/swagger";
import { FileInterceptor } from "@nestjs/platform-express";
import { MinioService } from "@api/files/minio.service";
import { RoleEnabled } from "@/decorators/role.decorator";
import { PaginationDto, PaginationResult } from "@/types/pagination.dto";
import { FileSizeValidationInterceptor } from "@/interceptors/file.interceptor";

const _schema = {
  schema: {
    type: "object",
    properties: {
      file: {
        type: "string",
        format: "binary",
      },
    },
  },
};

@ApiBearerAuth()
@Controller("files")
export class FilesController {
  constructor(
    private readonly filesService: FilesService,
    private readonly minioService: MinioService,
  ) {}

  @Post("upload")
  @ApiConsumes("multipart/form-data")
  @ApiBody(_schema)
  @UseInterceptors(
    FileInterceptor("file"),
    new FileSizeValidationInterceptor(typeSizes),
  )
  async upload(@UploadedFile() file: Express.Multer.File) {
    await this.minioService.uploadFile("consumer", file.path, file.mimetype);
    return await this.filesService.saveFile(file);
  }

  @Get()
  @RoleEnabled(Roles.ADMIN)
  async findAll(
    @Query() paginationQuery: PaginationDto,
  ): Promise<PaginationResult<File>> {
    return await this.filesService.findAll(paginationQuery);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.filesService.findOne(+id);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.filesService.remove(+id);
  }
}
