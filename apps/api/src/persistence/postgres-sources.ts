import { randomUUID } from 'node:crypto';
import type { Source } from '../../../../libs/contracts/src/index';
import { ApplicationError } from '../application-error';
import type { SourceToCopy } from '../sources/source-storage';
import type { PostgresDatabase } from './postgres-database';

interface Chunk {
  id: string;
  ordinal: number;
  text: string;
}

interface SourceRow {
  id: string;
  name: string;
  type: Source['type'];
  status: Source['status'];
  preview: string;
  error: string | null;
  retryable: number;
  chunks: number;
  archived: boolean;
  material_id: string | null;
  original_id: string | null;
  file_ext: string | null;
}

export class PostgresSources {
  constructor(private readonly db: PostgresDatabase) {}

  rows(id: string) {
    return this.db.all<SourceRow>(
      `SELECT id, name, type, status, preview, error, retryable, archived, material_id, original_id, file_ext,
        (SELECT COUNT(*) FROM chunks WHERE source_id = sources.id) AS chunks
      FROM sources WHERE doc_id = $1 ORDER BY position`,
      id,
    );
  }

  async copyDocumentSource(from: string, sourceId: string, to: string, archived: boolean) {
    const source = await this.db.one<SourceToCopy>(
      `SELECT id, name, type, file_ext AS extension, preview, original_id AS "originalId"
       FROM sources WHERE doc_id = $1 AND id = $2`,
      from,
      sourceId,
    );
    if (!source) throw new ApplicationError('missing', 'Source was not found.');
    return this.copySource(to, source, archived);
  }

  async copySource(docId: string, source: SourceToCopy, archived: boolean, materialId?: string) {
    const id = randomUUID();
    await this.db.run(
      `INSERT INTO sources (id, doc_id, name, type, file_ext, status, preview, archived, original_id, material_id)
      VALUES ($1, $2, $3, $4, $5, 'ready', $6, $7, $8, $9)`,
      id,
      docId,
      source.name,
      source.type,
      source.extension,
      source.preview,
      archived,
      source.type === 'file' ? (source.originalId ?? source.id) : null,
      materialId ?? null,
    );
    for (const chunk of await this.chunks(source.id)) {
      await this.db.run(
        'INSERT INTO chunks (id, source_id, ordinal, text) VALUES ($1, $2, $3, $4)',
        randomUUID(),
        id,
        chunk.ordinal,
        chunk.text,
      );
    }
    return id;
  }

  chunks(sourceId: string) {
    return this.db.all<Chunk>('SELECT id, ordinal, text FROM chunks WHERE source_id = $1 ORDER BY ordinal', sourceId);
  }
}
