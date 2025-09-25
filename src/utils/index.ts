import { Between } from "typeorm";
import * as bcrypt from "bcrypt";
import { FILE_TYPE_MAP } from "@/constants";
import { extname } from "path";
import { BadRequestException } from "@nestjs/common";

export const convertArrayQuery = ({ value }) => {
  return Array.isArray(value) ? value.map((v) => v.trim()) : [value];
};

export const setDateFilter = (
  where: any,
  dates: any,
  removeDeleted: boolean,
) => {
  if (Array.isArray(where)) {
    return where.map((w) => setDateFilter(w, dates, removeDeleted));
  } else {
    if (dates.startDate && dates.endDate) {
      dates.startDate.setUTCHours(0, 0, 0, 0);
      dates.endDate.setUTCHours(23, 59, 59, 999);
      where.createdAt = Between(
        dates.startDate.toISOString(),
        dates.endDate.toISOString(),
      );
    }
    if (!removeDeleted) {
      where.isDeleted = false;
    }
  }
  return where;
};

export const hashGenerator = async (password: string): Promise<string> => {
  const salt = bcrypt.genSaltSync(10);
  return bcrypt.hashSync(password, salt);
};

export const hashCompare = async (password: string, hash: string) => {
  return bcrypt.compareSync(password, hash);
};

export const foldersByType = (req: any, file: any, cb: any) => {
  let folder = ""; // Default folder for unsupported types

  // Determine folder based on MIME type
  if (FILE_TYPE_MAP.images.includes(file.mimetype)) {
    folder = "./uploads/images";
  } else if (FILE_TYPE_MAP.videos.includes(file.mimetype)) {
    folder = "./uploads/videos";
  } else if (FILE_TYPE_MAP.documents.includes(file.mimetype)) {
    folder = "./uploads/documents";
  } else folder = "./uploads/others";

  // Pass folder to callback
  cb(null, folder);
};

export const fileNameGenerator = (req: any, file: any, cb: any) => {
  const name = Buffer.from(
    file.originalname.split(".")[0].replaceAll(" ", "_"),
    "latin1",
  ).toString("utf-8");
  const fileExtName = extname(file.originalname);
  const randomName = Array(4)
    .fill(null)
    .map(() => Math.round(Math.random() * 16).toString(16))
    .join("");
  cb(null, `${name}_${randomName}${fileExtName}`);
};

export const fileFilter = (req: any, file: any, cb: any) => {
  const isAllowedFiles: boolean = file.mimetype.match(
    /\/(jpg|jpeg|png|pdf|mp4|mov|mpeg|msword|vnd.openxmlformats-officedocument.wordprocessingml.document|vnd.openxmlformats-officedocument.spreadsheetml.sheet|vnd.ms-excel|plain)$/,
  );
  if (!isAllowedFiles)
    return cb(
      new BadRequestException(
        "Only image, video, docx, doc, txt files are allowed!",
      ),
      false,
    );

  cb(null, true);
};
