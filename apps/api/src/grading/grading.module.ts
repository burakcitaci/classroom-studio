import { Module } from '@nestjs/common';
import { GradingController } from './grading.controller';
import { GradingWorker } from './grading-worker';
import { GradingService, type Grader } from './grading.service';
import { PostgresGradingStore } from './postgres-grading-store';
import { PersistenceModule } from '../persistence/persistence.module';
import { StudioStore } from '../persistence/studio-store';
import { GRADING_PROVIDER, ProvidersModule } from '../providers/providers.module';
import { readSubmission } from '../sources/local-source-files';
@Module({
  imports: [PersistenceModule, ProvidersModule],
  controllers: [GradingController],
  providers: [
    GradingWorker,
    {
      provide: GradingService,
      inject: [StudioStore, GRADING_PROVIDER],
      useFactory: (store: StudioStore, grader: Grader) =>
        new GradingService(new PostgresGradingStore(store), grader, readSubmission),
    },
  ],
})
export class GradingModule {}
