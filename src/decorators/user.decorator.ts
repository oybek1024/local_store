import { applyDecorators, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@guards/index';

export function UserDecorator() {
  return applyDecorators(UseGuards(AuthGuard));
}
