import { Module } from '@nestjs/common';
import { StudioConfigModule } from '../config/studio-config.module';
import { StudioConfig } from '../config/studio-config';
import { PostgresDocuments } from './postgres-documents';
import { StudioStore } from './studio-store';

@Module({
  imports: [StudioConfigModule],
  providers: [
    {
      provide: StudioStore,
      useFactory: (config: StudioConfig) =>
        StudioStore.connect(config.dataDir, config.databaseUrl, config.databaseSchema),
      inject: [StudioConfig],
    },
    { provide: PostgresDocuments, inject: [StudioStore], useFactory: (store: StudioStore) => store.documents },
  ],
  exports: [StudioStore, PostgresDocuments],
})
export class PersistenceModule {}
