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
import { DocumentTypesModule } from '../document-types/document-types.module';
import { DocumentTypesService } from '../document-types/document-types.service';

@Module({
  imports: [PersistenceModule, ClassroomsModule, SourcesModule, DocumentTypesModule],
  controllers: [DocumentsController],
  providers: [
    { provide: DocumentChanges, inject: [PostgresDocuments], useFactory: (store: PostgresDocuments) => new DocumentChanges(store) },
    {
      provide: DocumentsService,
      inject: [PostgresDocuments, DocumentChanges, ClassroomsService, SourcesService, DocumentTypesService],
      useFactory: (store: PostgresDocuments, changes: DocumentChanges, classrooms: ClassroomsService,
        sources: SourcesService, types: DocumentTypesService) =>
        new DocumentsService(store, changes, classrooms, sources, types),
    },
  ],
})
export class DocumentsModule {}
