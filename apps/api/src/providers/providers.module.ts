import { Module } from '@nestjs/common';
import { StudioConfigModule } from '../config/studio-config.module.ts';
import { StudioConfig } from '../config/studio-config.ts';
import { DemoGenerator } from '../generation/assessment/demo-generator.ts';
import { DemoIndex } from '../sources/retrieval.ts';
import { OllamaGenerator } from './ollama-generator.ts';
import { QdrantIndex } from './qdrant-index.ts';

export const VECTOR_INDEX = Symbol('VectorIndex');
export const GENERATOR = Symbol('Generator');

@Module({
  imports: [StudioConfigModule],
  providers: [
    {
      provide: VECTOR_INDEX,
      useFactory: (config: StudioConfig) => (config.provider === 'demo' ? new DemoIndex() : new QdrantIndex(config)),
      inject: [StudioConfig],
    },
    {
      provide: GENERATOR,
      useFactory: (config: StudioConfig) =>
        config.provider === 'demo' ? new DemoGenerator() : new OllamaGenerator(config.ollamaUrl, config.model),
      inject: [StudioConfig],
    },
  ],
  exports: [VECTOR_INDEX, GENERATOR],
})
export class ProvidersModule {}
