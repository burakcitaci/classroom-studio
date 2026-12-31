import { Module } from '@nestjs/common';
import { PersistenceModule } from '../persistence/persistence.module';
import { StudioStore } from '../persistence/studio-store';
import { DOCUMENT_TYPE_GUIDANCE_MODEL, ProvidersModule } from '../providers/providers.module';
import { PostgresDocumentTypes } from './postgres-document-types';
import { DocumentTypesController } from './document-types.controller';
import { DocumentTypesService } from './document-types.service';
import type { DocumentTypeGuidanceModel } from './document-type-guidance';

@Module({
  imports: [PersistenceModule, ProvidersModule],
  providers: [
    {
      provide: DocumentTypesService,
      inject: [StudioStore, DOCUMENT_TYPE_GUIDANCE_MODEL],
      useFactory: (store: StudioStore, guidance: DocumentTypeGuidanceModel) =>
        new DocumentTypesService(new PostgresDocumentTypes(store), guidance),
    },
  ],
  controllers: [DocumentTypesController],
  exports: [DocumentTypesService],
})
export class DocumentTypesModule {}
