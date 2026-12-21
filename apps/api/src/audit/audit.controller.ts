import { Controller, Get, Query } from '@nestjs/common';
import { auditSearchSchema } from '../../../../libs/contracts/src/index';
import { check } from '../http/validation';
import { AuditService } from './audit.service';

@Controller('audit')
export class AuditController {
  constructor(private readonly audit: AuditService) {}

  @Get()
  list(@Query() query: unknown) {
    return this.audit.list(check(auditSearchSchema, query));
  }
}
