import { Module } from '@nestjs/common';
import { ClassroomsModule } from '../classrooms/classrooms.module.ts';
import { PersistenceModule } from '../persistence/persistence.module.ts';
import { SourcesModule } from '../sources/sources.module.ts';
import { DocumentsController } from './documents.controller.ts';
import { DocumentsService } from './documents.service.ts';

@Module({
  imports: [PersistenceModule, ClassroomsModule, SourcesModule],
  controllers: [DocumentsController],
  providers: [DocumentsService],
})
export class DocumentsModule {}
