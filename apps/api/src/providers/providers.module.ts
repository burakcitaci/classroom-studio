import { DemoGrader, OllamaGrader } from './ollama-grader';
import { Module } from '@nestjs/common';
import { StudioConfigModule } from '../config/studio-config.module';
import { StudioConfig } from '../config/studio-config';
import { DemoGenerator } from '../generation/assessment/demo-generator';
import { DemoIndex } from '../sources/retrieval';
import { ConfiguredGemini } from './configured-gemini';
import { OllamaGenerator } from './ollama-generator';
import { QdrantIndex } from './qdrant-index';

export const GRADING_PROVIDER = Symbol('GradingProvider');
export const VECTOR_INDEX = Symbol('VectorIndex');
export const GENERATOR = Symbol('Generator');

@Module({
  imports: [StudioConfigModule],
  providers: [
    {
      provide: GRADING_PROVIDER,
      inject: [StudioConfig],
      useFactory: (config: StudioConfig) =>
        config.provider === 'demo' ? new DemoGrader() : new OllamaGrader(config.ollamaUrl, config.model),
    },
    {
      provide: ConfiguredGemini,
      inject: [StudioConfig],
      useFactory: (config: StudioConfig) => new ConfiguredGemini(config),
    },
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
  exports: [GRADING_PROVIDER, VECTOR_INDEX, GENERATOR, ConfiguredGemini],
})
export class ProvidersModule {}
