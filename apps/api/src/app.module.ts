import { Module } from '@nestjs/common';
import { DocumentTypesModule } from './document-types/document-types.module.ts';
import { ClassroomsModule } from './classrooms/classrooms.module.ts';
import { StudioConfigModule } from './config/studio-config.module.ts';
import { DocumentsModule } from './documents/documents.module.ts';
import { ExportsModule } from './exports/exports.module.ts';
import { GenerationModule } from './generation/generation.module.ts';
import { ProvidersModule } from './providers/providers.module.ts';
import { SourcesModule } from './sources/sources.module.ts';
import { StudioController } from './studio.controller.ts';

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
})
export class AppModule {}
