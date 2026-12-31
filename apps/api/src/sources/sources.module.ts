import { Module } from '@nestjs/common';
import { ClassroomsModule } from '../classrooms/classrooms.module';
import { ClassroomsService } from '../classrooms/classrooms.service';
import { PersistenceModule } from '../persistence/persistence.module';
import { StudioStore } from '../persistence/studio-store';
import { ProvidersModule, VECTOR_INDEX } from '../providers/providers.module';
import { ClassLibrary } from './class-library';
import { LocalSourceFiles } from './local-source-files';
import { PostgresSourceStorage } from './postgres-source-storage';
import type { VectorIndex } from './retrieval';
import { SourceProcessor } from './source-processor';
import { SourceWorker } from './source-worker';
import { SourcesController } from './sources.controller';
import { SourcesService } from './sources.service';
import { ClassLibraryController } from './class-library.controller';
import { TeacherLibraryController } from './teacher-library.controller';

@Module({
  imports: [ClassroomsModule, PersistenceModule, ProvidersModule],
  controllers: [SourcesController, ClassLibraryController, TeacherLibraryController],
  providers: [
    SourceWorker,
    {
      provide: SourceProcessor,
      inject: [StudioStore, VECTOR_INDEX],
      useFactory: (store: StudioStore, index: VectorIndex) =>
        new SourceProcessor(new PostgresSourceStorage(store), new LocalSourceFiles((id) => store.file(id)), index),
    },
    {
      provide: SourcesService,
      inject: [StudioStore, VECTOR_INDEX],
      useFactory: (store: StudioStore, index: VectorIndex) =>
        new SourcesService(new PostgresSourceStorage(store), new LocalSourceFiles((id) => store.file(id)), index),
    },
    {
      provide: ClassLibrary,
      inject: [ClassroomsService, SourcesService],
      useFactory: (classrooms: ClassroomsService, sources: SourcesService) => new ClassLibrary(classrooms, sources),
    },
  ],
  exports: [SourcesService],
})
export class SourcesModule {}
