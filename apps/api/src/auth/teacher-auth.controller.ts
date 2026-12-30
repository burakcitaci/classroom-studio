import { Body, Controller, Get, Post, Req, Res, UnauthorizedException } from '@nestjs/common';
import type { Request, Response } from 'express';
import { PostgresTeacherAuth } from './postgres-teacher-auth';

const cookieName = 'studio_session';
export function sessionToken(request: Request) {
  const cookie = request.headers.cookie?.split(';').map((part) => part.trim()).find((part) => part.startsWith(cookieName + '='));
  return cookie?.slice(cookieName.length + 1);
}

@Controller('auth')
export class TeacherAuthController {
  constructor(private readonly auth: PostgresTeacherAuth) {}

  private setCookie(response: Response, token: string, maxAge?: number) {
    response.cookie(cookieName, token, { httpOnly: true, sameSite: 'strict', path: '/', ...(maxAge ? { maxAge: maxAge * 1000 } : {}) });
  }

  @Post('register')
  async register(@Body() body: unknown, @Res({ passthrough: true }) response: Response) {
    const result = await this.auth.register(body);
    this.setCookie(response, result.token, result.maxAge);
    return result.teacher;
  }

  @Post('login')
  async login(@Body() body: unknown, @Res({ passthrough: true }) response: Response) {
    const result = await this.auth.login(body);
    this.setCookie(response, result.token, result.maxAge);
    return result.teacher;
  }

  @Get('me')
  async me(@Req() request: Request) {
    const teacher = await this.auth.fromToken(sessionToken(request));
    if (!teacher) throw new UnauthorizedException();
    return teacher;
  }

  @Post('logout')
  async logout(@Req() request: Request, @Res({ passthrough: true }) response: Response) {
    await this.auth.logout(sessionToken(request));
    response.clearCookie(cookieName, { path: '/' });
    return { signedOut: true };
  }
}
