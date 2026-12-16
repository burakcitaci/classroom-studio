import { Module } from '@nestjs/common';
import { StudioConfigModule } from '../config/studio-config.module';
import { StudioConfig } from '../config/studio-config';
import { DemoGenerator } from '../generation/assessment/demo-generator';
import { DemoIndex } from '../sources/retrieval';
import { ConfiguredGemini } from './configured-gemini';
import { OllamaGenerator } from './ollama-generator';
import { QdrantIndex } from './qdrant-index';

export const VECTOR_INDEX = Symbol('VectorIndex');
export const GENERATOR = Symbol('Generator');

@Module({
  imports: [StudioConfigModule],
  providers: [
    { provide: ConfiguredGemini, inject: [StudioConfig], useFactory: (config: StudioConfig) => new ConfiguredGemini(config) },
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
  exports: [VECTOR_INDEX, GENERATOR, ConfiguredGemini],
})
export class ProvidersModule {}
