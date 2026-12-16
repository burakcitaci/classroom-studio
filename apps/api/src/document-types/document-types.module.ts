import { Module } from '@nestjs/common';
import { PersistenceModule } from '../persistence/persistence.module';
import { StudioStore } from '../persistence/studio-store';
import { PostgresDocumentTypes } from './postgres-document-types';
import { DocumentTypesController } from './document-types.controller';
import { DocumentTypesService } from './document-types.service';

@Module({
  imports: [PersistenceModule],
  providers: [
    {
      provide: DocumentTypesService,
      inject: [StudioStore],
      useFactory: (store: StudioStore) => new DocumentTypesService(new PostgresDocumentTypes(store)),
    },
  ],
  controllers: [DocumentTypesController],
  exports: [DocumentTypesService],
})
export class DocumentTypesModule {}
