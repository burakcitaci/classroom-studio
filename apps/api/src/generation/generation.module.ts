import { Module } from '@nestjs/common';
import { StudioConfigModule } from '../config/studio-config.module';
import { PersistenceModule } from '../persistence/persistence.module';
import { ProvidersModule } from '../providers/providers.module';
import { GenerationController } from './generation.controller';
import { GenerationService } from './generation.service';

@Module({
  imports: [StudioConfigModule, PersistenceModule, ProvidersModule],
  controllers: [GenerationController],
  providers: [GenerationService],
})
export class GenerationModule {}
