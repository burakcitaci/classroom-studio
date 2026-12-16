import { Module } from '@nestjs/common';
import { StudioConfigModule } from '../config/studio-config.module';
import { PersistenceModule } from '../persistence/persistence.module';
import { StudioStore } from '../persistence/studio-store';
import { GENERATOR, ProvidersModule, VECTOR_INDEX } from '../providers/providers.module';
import { GenerationController } from './generation.controller';
import { StudioConfig } from '../config/studio-config';
import { ConfiguredGemini } from '../providers/configured-gemini';
import type { VectorIndex } from '../sources/retrieval';
import type { Generator } from './generation-provider';
import { generationObserver } from './generation-telemetry';
import { GenerationRequests } from './generation-requests';
import { GenerationWorker } from './generation-worker';
import { type CloudReview, GenerationService } from './generation.service';
import { PostgresGenerationJobs } from './postgres-generation-jobs';

@Module({
  imports: [StudioConfigModule, PersistenceModule, ProvidersModule],
  controllers: [GenerationController],
  providers: [
    GenerationWorker,
    {
      provide: GenerationRequests,
      inject: [StudioStore, GENERATOR, ConfiguredGemini],
      useFactory: (store: StudioStore, generator: Generator, cloudReview: CloudReview) =>
        new GenerationRequests(new PostgresGenerationJobs(store), generator, cloudReview),
    },
    {
      provide: GenerationService,
      inject: [StudioStore, VECTOR_INDEX, GENERATOR, StudioConfig, ConfiguredGemini],
      useFactory: (
        store: StudioStore,
        index: VectorIndex,
        generator: Generator,
        config: StudioConfig,
        cloudReview: CloudReview,
      ) =>
        new GenerationService(
          new PostgresGenerationJobs(store),
          index,
          generator,
          generationObserver,
          config.demoDelay,
          cloudReview,
        ),
    },
  ],
})
export class GenerationModule {}
