import { Module } from '@nestjs/common';
import { StudioConfigModule } from '../config/studio-config.module.ts';
import { StudioConfig } from '../config/studio-config.ts';
import { StudioStore } from './studio-store.ts';

@Module({
  imports: [StudioConfigModule],
  providers: [
    {
      provide: StudioStore,
      useFactory: (config: StudioConfig) =>
        StudioStore.connect(config.dataDir, config.databaseUrl, config.databaseSchema),
      inject: [StudioConfig],
    },
  ],
  exports: [StudioStore],
})
export class PersistenceModule {}
