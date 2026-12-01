import { Module } from '@nestjs/common';
import { PersistenceModule } from '../persistence/persistence.module.ts';
import { DocumentTypesController } from './document-types.controller.ts';
import { DocumentTypesService } from './document-types.service.ts';

@Module({
  imports: [PersistenceModule],
  providers: [DocumentTypesService],
  controllers: [DocumentTypesController],
  exports: [DocumentTypesService],
})
export class DocumentTypesModule {}
