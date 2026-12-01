import { Module } from '@nestjs/common';
import { ClassroomsModule } from '../classrooms/classrooms.module.ts';
import { PersistenceModule } from '../persistence/persistence.module.ts';
import { ProvidersModule } from '../providers/providers.module.ts';
import { SourcesController } from './sources.controller.ts';
import { SourcesService } from './sources.service.ts';
import { ClassLibraryController } from './class-library.controller.ts';

@Module({
  imports: [ClassroomsModule, PersistenceModule, ProvidersModule],
  controllers: [SourcesController, ClassLibraryController],
  providers: [SourcesService],
  exports: [SourcesService],
})
export class SourcesModule {}
