import { Module } from "@nestjs/common";
import { FilesService } from "./files.service";
import { FilesController } from "./files.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { File } from "./entities/file.entity";
import { MulterModule } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { fileFilter, fileNameGenerator, foldersByType } from "@/utils";
import { MinioService } from "@api/files/minio.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([File]),
    MulterModule.register({
      storage: diskStorage({
        destination: foldersByType,
        filename: fileNameGenerator,
      }),
      fileFilter: fileFilter,
      limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
    }),
  ],
  controllers: [FilesController],
  providers: [FilesService, MinioService],
})
export class FilesModule {}
