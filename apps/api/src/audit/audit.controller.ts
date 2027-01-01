import { Delete, HttpCode, Controller, Get, Param, Query } from '@nestjs/common';
import { auditSearchSchema, uuid } from '../../../../libs/contracts/src/index';
import { check } from '../http/validation';
import { AuditService } from './audit.service';

@Controller('audit')
export class AuditController {
  constructor(private readonly audit: AuditService) {}

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string) {
    return this.audit.remove(check(uuid, id));
  }

  @Get()
  list(@Query() query: unknown) {
    return this.audit.list(check(auditSearchSchema, query));
  }

  @Get(':id')
  detail(@Param('id') id: string) {
    return this.audit.guidanceDetail(check(uuid, id));
  }
}
