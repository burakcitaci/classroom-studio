import { readFile } from 'node:fs/promises';
import { ApplicationError } from '../application-error';
import { Module } from '@nestjs/common';
import { PersistenceModule } from '../persistence/persistence.module';
import { StudioStore } from '../persistence/studio-store';
import { ExportDocument } from './export-document';
import { ExportsController } from './exports.controller';

@Module({
  imports: [PersistenceModule],
  controllers: [ExportsController],
  providers: [
    {
      provide: ExportDocument,
      inject: [StudioStore],
      useFactory: (store: StudioStore) =>
        new ExportDocument({
          current: (id) => store.documents.document(id),
          materials: async (id, stimulusIds, includeOriginals) => {
            const sources = new Map((await store.sources.rows(id)).map((source) => [source.id, source]));
            const materials = await Promise.all(stimulusIds.map(async (sourceId, index) => {
              const source = sources.get(sourceId);
              if (!source && includeOriginals) throw new ApplicationError('missing', 'An original stimulus file is unavailable.');
              if (!source || (source.status !== 'ready' && !(includeOriginals && source.type === 'file'))) return;
              const passages = (await store.sources.chunks(sourceId)).map((chunk) => chunk.text);
              const original = includeOriginals && source.type === 'file' && source.file_ext
                ? {
                    extension: source.file_ext,
                    bytes: await readFile(store.file(source.original_id ?? source.id)).catch(() => {
                      throw new ApplicationError('missing', 'An original stimulus file is unavailable.');
                    }),
                  }
                : undefined;
              return { label: 'M' + (index + 1), name: source.name, passages, original };
            }));
            return materials.filter((material) => material !== undefined);
          },
          revision: (id, version) => store.documents.snapshot(id, version),
        }),
    },
  ],
})
export class ExportsModule {}
