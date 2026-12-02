import { Module } from '@nestjs/common';
import { ClassroomsModule } from '../classrooms/classrooms.module';
import { PersistenceModule } from '../persistence/persistence.module';
import { ProvidersModule } from '../providers/providers.module';
import { SourcesController } from './sources.controller';
import { SourcesService } from './sources.service';
import { ClassLibraryController } from './class-library.controller';

@Module({
  imports: [ClassroomsModule, PersistenceModule, ProvidersModule],
  controllers: [SourcesController, ClassLibraryController],
  providers: [SourcesService],
  exports: [SourcesService],
})
export class SourcesModule {}
