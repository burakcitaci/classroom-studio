import { Module } from '@nestjs/common';
import { ClassroomsService } from '../classrooms/classrooms.service';
import { PostgresDocuments } from '../persistence/postgres-documents';
import { SourcesService } from '../sources/sources.service';
import { DocumentChanges } from './document-changes';
import { ClassroomsModule } from '../classrooms/classrooms.module';
import { PersistenceModule } from '../persistence/persistence.module';
import { SourcesModule } from '../sources/sources.module';
import { DocumentsController } from './documents.controller';
import { DocumentsService } from './documents.service';

@Module({
  imports: [PersistenceModule, ClassroomsModule, SourcesModule],
  controllers: [DocumentsController],
  providers: [
    { provide: DocumentChanges, inject: [PostgresDocuments], useFactory: (store: PostgresDocuments) => new DocumentChanges(store) },
    {
      provide: DocumentsService,
      inject: [PostgresDocuments, DocumentChanges, ClassroomsService, SourcesService],
      useFactory: (store: PostgresDocuments, changes: DocumentChanges, classrooms: ClassroomsService, sources: SourcesService) =>
        new DocumentsService(store, changes, classrooms, sources),
    },
  ],
})
export class DocumentsModule {}
