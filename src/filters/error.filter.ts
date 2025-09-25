import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { errorLog } from '../utils/logs';

@Catch(HttpException)
export class GlobalErrorFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const message = exception['response']?.message || exception.message;
    const details = exception['response']?.details || null;
    errorLog(
      'api',
      `[${request.method} | ${status}] ${request['url']} \x1b[33m[ REASON: ${message} ]`,
    );
    if (request.url.startsWith('/transactions')) {
      return response.status(200).json(exception['response']);
    }
    response.status(status).json({
      success: false,
      statusCode: status,
      message,
      details,
    });
  }
}
