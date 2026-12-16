import { Catch, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { ApplicationError } from '../application-error';

const statusByKind = {
  invalid: { code: 400, label: 'Bad Request' },
  missing: { code: 404, label: 'Not Found' },
  conflict: { code: 409, label: 'Conflict' },
  unavailable: { code: 503, label: 'Service Unavailable' },
} as const;

@Catch(ApplicationError)
export class ApplicationErrorFilter implements ExceptionFilter<ApplicationError> {
  constructor(private readonly adapter: HttpAdapterHost) {}

  catch(error: ApplicationError, host: ArgumentsHost) {
    const { code, label } = statusByKind[error.kind];
    const body = error.details ?? { statusCode: code, message: error.message, error: label };
    this.adapter.httpAdapter.reply(host.switchToHttp().getResponse(), body, code);
  }
}
