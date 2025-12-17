import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { UserEntity } from '@app/user/user.entity';
import { ExpressRequest } from '@app/types/express-request.interface';

export const User = createParamDecorator(
  (data: keyof UserEntity, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<ExpressRequest>();

    if (!request.user) {
      return null;
    }

    if (data) {
      return request.user[data];
    }

    return request.user;
  },
);
