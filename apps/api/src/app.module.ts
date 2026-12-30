import { GradingModule } from './grading/grading.module';
import { TeacherAuthModule } from './auth/teacher-auth.module';
import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { AuditModule } from './audit/audit.module';
import { DocumentTypesModule } from './document-types/document-types.module';
import { ClassroomsModule } from './classrooms/classrooms.module';
import { StudioConfigModule } from './config/studio-config.module';
import { StudioConfig } from './config/studio-config';
import { DocumentsModule } from './documents/documents.module';
import { ExportsModule } from './exports/exports.module';
import { GenerationModule } from './generation/generation.module';
import { ApplicationErrorFilter } from './http/application-error';
import type { Generator } from './generation/generation-provider';
import { ConfiguredGemini } from './providers/configured-gemini';
import { GENERATOR, ProvidersModule } from './providers/providers.module';
import { SourcesModule } from './sources/sources.module';
import { StudioController } from './studio.controller';
import { StudioModels } from './studio-models';
import { StudioTelemetry } from './telemetry/studio-telemetry';

@Module({
  imports: [
    GradingModule,
    TeacherAuthModule,
    AuditModule,
    DocumentTypesModule,
    StudioConfigModule,
    ProvidersModule,
    ClassroomsModule,
    DocumentsModule,
    SourcesModule,
    GenerationModule,
    ExportsModule,
  ],
  controllers: [StudioController],
  providers: [
    StudioTelemetry,
    { provide: APP_FILTER, useClass: ApplicationErrorFilter },
    {
      provide: StudioModels,
      inject: [StudioConfig, GENERATOR, ConfiguredGemini],
      useFactory: (config: StudioConfig, generator: Generator, gemini: ConfiguredGemini) =>
        new StudioModels(config.provider, generator, gemini),
    },
  ],
})
export class AppModule {}
