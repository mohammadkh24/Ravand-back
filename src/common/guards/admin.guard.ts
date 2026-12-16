import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

import { UserRole } from 'src/modules/user/enums/user-role.enum';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    const user = request.user;

    if (!user || user.role !== UserRole.ADMIN) {
      throw new ForbiddenException(
        'شما دسترسی لازم برای انجام این عملیات را ندارید.',
      );
    }

    return true;
  }
}
