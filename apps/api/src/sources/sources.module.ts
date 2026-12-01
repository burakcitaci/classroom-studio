import { Module } from '@nestjs/common';
import { ClassroomsModule } from '../classrooms/classrooms.module.js';
import { PersistenceModule } from '../persistence/persistence.module.js';
import { ProvidersModule } from '../providers/providers.module.js';
import { SourcesController } from './sources.controller.js';
import { SourcesService } from './sources.service.js';
import { ClassLibraryController } from './class-library.controller.js';

@Module({
  imports: [ClassroomsModule, PersistenceModule, ProvidersModule],
  controllers: [SourcesController, ClassLibraryController],
  providers: [SourcesService],
  exports: [SourcesService],
})
export class SourcesModule {}
