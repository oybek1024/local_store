import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResModel } from '../types/response.model';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<ResModel>> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse();
    const now = Date.now();
    return next.handle().pipe(
      map((resData: any) => {
        const responseTime: number = Date.now() - now;
        return {
          success: response.statusCode < 400,
          statusCode: response.statusCode,
          data: resData?.data || resData,
          pagination: resData?.pagination,
          responseTime,
        };
      }),
    );
  }
}
