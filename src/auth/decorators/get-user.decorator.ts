import { createParamDecorator, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';

export interface JwtUserPayload {
  id: string;
  email: string;
}

export const GetUser = createParamDecorator((data: keyof JwtUserPayload | undefined, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest<Request>();
  if (!req.user) throw new UnauthorizedException('User not authenticated');
  const user: JwtUserPayload = req.user as JwtUserPayload;

  return data ? user[data] : user;
});
