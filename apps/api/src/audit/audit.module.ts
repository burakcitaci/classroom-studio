import { Module } from '@nestjs/common';
import { PersistenceModule } from '../persistence/persistence.module';
import { StudioStore } from '../persistence/studio-store';
import { AuditController } from './audit.controller';
import { AuditService } from './audit.service';
import { PostgresAuditRecords } from './postgres-audit-records';

@Module({
  imports: [PersistenceModule],
  controllers: [AuditController],
  providers: [
    {
      provide: AuditService,
      inject: [StudioStore],
      useFactory: (store: StudioStore) => new AuditService(new PostgresAuditRecords(store)),
    },
  ],
})
export class AuditModule {}
