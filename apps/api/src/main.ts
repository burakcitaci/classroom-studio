import 'reflect-metadata';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import type { NextFunction, Request, Response } from 'express';
import { AppModule } from './app.module';
import { StudioConfig } from './config/studio-config';
import { localOnly } from './http/local-only.middleware';
import { watchParentProcess } from './parent-process';
import { StudioTelemetry } from './telemetry/studio-telemetry';
import { PostgresTeacherAuth } from './auth/postgres-teacher-auth';
import { sessionToken } from './auth/teacher-auth.controller';
import { StudioStore } from './persistence/studio-store';
import { createLogger } from './telemetry/logger';

const logger = createLogger('classroom-studio.api');

async function bootstrap() {
  watchParentProcess();
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: false,
    bodyParser: false,
    abortOnError: false,
  });
  const { port, provider } = app.get(StudioConfig);
  const telemetry = app.get(StudioTelemetry);
  const telemetryEnabled = telemetry.start();
  app.enableShutdownHooks();
  app.setGlobalPrefix('api');
  app.use(localOnly);
  const auth = app.get(PostgresTeacherAuth);
  const store = app.get(StudioStore);
  app.use(async (request: Request, response: Response, next: NextFunction) => {
    if (!request.path.startsWith('/api/') ||
        request.path === '/api/status' ||
        request.path === '/api/auth/login' ||
        request.path === '/api/auth/register') {
      next();
      return;
    }
    try {
      const teacher = await auth.fromToken(sessionToken(request));
      if (teacher) store.asUser(teacher.id, next);
      else response.status(401).json({ message: 'Sign in to continue.' });
    } catch {
      response.status(503).json({ message: 'Authentication is temporarily unavailable.' });
    }
  });
  if (telemetryEnabled) app.use(telemetry.requestMiddleware());
  app.useBodyParser('json', { limit: '2mb' });

  const web = resolve('dist/web/browser');
  if (existsSync(web)) app.useStaticAssets(web);
  if (existsSync(web)) {
    const express = app.getHttpAdapter().getInstance();
    for (const route of ['/login', '/register', '/profile', '/library']) {
      express.get(route, (_request: unknown, response: { sendFile(path: string): void }) =>
        response.sendFile(resolve(web, 'index.html')));
    }
  }
  await app.listen(port, '127.0.0.1');
  logger.info('Classroom Studio (' + provider + ') at http://127.0.0.1:' + port);
}

void bootstrap().catch((error: unknown) => {
  const code = error instanceof Error && 'code' in error ? String(error.code) : undefined;
  const hint =
    code === 'EADDRINUSE'
      ? 'The API port is already in use. Stop the existing API process, then retry.'
      : 'Check PostgreSQL, DATABASE_URL, the port and local data directory.';
  logger.error('Classroom Studio could not start' + (code ? ' (' + code + ')' : '') + '. ' + hint);
  // A failed listen can leave the database pool open, so exit after reporting the failure.
  process.exit(1);
});
