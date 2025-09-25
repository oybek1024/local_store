import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';
import { apiInfo } from '../utils/logs';

// import { UserEntity } from '../api/users/entities/user.entity';

@Injectable()
export class LogMiddleware implements NestMiddleware {
  use(request: Request, response: Response, next: () => void) {
    const baseUrl = request.baseUrl;
    const query = request.query;
    response.on('finish', () => {
      let status = response['statusCode'];
      const user = request['user'] || null;
      if (status >= 200 && status < 400) {
        if (status === 304) {
          status = 200;
        }
        apiInfo(
          `[${user?.id && '🏌️‍ ' + user?.id + ' | '} ${request.method} | ${status}] ${baseUrl} \x1b[33m${JSON.stringify(query).replaceAll(',', ' ').replaceAll('"', '')}`,
        );
      }
    });

    next();
  }
}
