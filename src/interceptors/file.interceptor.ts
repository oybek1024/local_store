import {
  BadRequestException,
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from "@nestjs/common";
import { Observable } from "rxjs";

@Injectable()
export class FileSizeValidationInterceptor implements NestInterceptor {
  constructor(private readonly maxSizes: Record<string, number>) {} // maxSizes is a map of MIME type to max size in bytes

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const file = request.file;

    if (!file) {
      throw new BadRequestException("File required");
    }

    const maxSize = this.maxSizes[file.mimetype];
    if (!maxSize) {
      throw new BadRequestException(`Unknown file type: ${file.mimetype}`);
    }

    if (file.size > maxSize) {
      throw new BadRequestException(
        `File size exceeds the limit of ${maxSize / (1024 * 1024)} MB for ${file.mimetype}`,
      );
    }

    return next.handle();
  }
}
