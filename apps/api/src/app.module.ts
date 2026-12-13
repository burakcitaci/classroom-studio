import { Module } from '@nestjs/common';
import { DocumentTypesModule } from './document-types/document-types.module';
import { ClassroomsModule } from './classrooms/classrooms.module';
import { StudioConfigModule } from './config/studio-config.module';
import { DocumentsModule } from './documents/documents.module';
import { ExportsModule } from './exports/exports.module';
import { GenerationModule } from './generation/generation.module';
import { ProvidersModule } from './providers/providers.module';
import { SourcesModule } from './sources/sources.module';
import { StudioController } from './studio.controller';
import { StudioTelemetry } from './telemetry/studio-telemetry';

@Module({
  imports: [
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
  providers: [StudioTelemetry],
})
export class AppModule {}
