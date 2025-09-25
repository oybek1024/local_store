import { Injectable } from "@nestjs/common";
import { S3Client } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import * as process from "node:process";
import { createReadStream } from "fs";

@Injectable()
export class MinioService {
  private readonly s3: S3Client;

  constructor() {
    this.s3 = new S3Client({
      region: "us-east-1", // dummy region, MinIO ignores it
      endpoint: process.env.MINIO_SERVER_ENDPOINT, // MinIO URL
      credentials: {
        accessKeyId: process.env.MINIO_ACCESS_KEY,
        secretAccessKey: process.env.MINIO_SECRET_KEY,
      },
      forcePathStyle: true, // Important for MinIO!
    });
  }

  async uploadFile(
    bucket: string,
    path: string,
    contentType: string,
  ): Promise<string> {
    const stream = createReadStream(path);
    const upload = new Upload({
      client: this.s3,
      params: {
        Bucket: bucket,
        Key: path,
        Body: stream,
        ContentType: contentType,
      },
    });

    await upload.done();
    return `${process.env.MINIO_SERVER_ENDPOINT}/${bucket}/${path}`;
  }
}
