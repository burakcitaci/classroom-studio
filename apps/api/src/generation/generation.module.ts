import { Module } from '@nestjs/common';
import { StudioConfigModule } from '../config/studio-config.module.ts';
import { PersistenceModule } from '../persistence/persistence.module.ts';
import { ProvidersModule } from '../providers/providers.module.ts';
import { GenerationController } from './generation.controller.ts';
import { GenerationService } from './generation.service.ts';

@Module({
  imports: [StudioConfigModule, PersistenceModule, ProvidersModule],
  controllers: [GenerationController],
  providers: [GenerationService],
})
export class GenerationModule {}
