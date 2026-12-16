import { Module } from '@nestjs/common';
import { PersistenceModule } from '../persistence/persistence.module';
import { PostgresDocuments } from '../persistence/postgres-documents';
import { ExportDocument } from './export-document';
import { ExportsController } from './exports.controller';

@Module({
  imports: [PersistenceModule],
  controllers: [ExportsController],
  providers: [
    {
      provide: ExportDocument,
      inject: [PostgresDocuments],
      useFactory: (store: PostgresDocuments) =>
        new ExportDocument({
          current: (id) => store.document(id),
          revision: (id, version) => store.snapshot(id, version),
        }),
    },
  ],
})
export class ExportsModule {}
