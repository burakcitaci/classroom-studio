import type { DocumentType, DocumentTypeInput, ModelRequest } from '../../../../libs/contracts/src/index';
import { StudioStore, decode, encode, now } from '../persistence/studio-store';
import type { DocumentTypeRepository, DocumentTypeUpdate } from './document-types.service';
import type { CurriculumChunk } from './curriculum-suggestions';

type Row = Omit<DocumentType, 'archived' | 'curriculum'> & { archived: number; curriculum: string | null };
const view = (row: Row): DocumentType => ({ ...row, archived: Boolean(row.archived),
  curriculum: row.curriculum ? decode(row.curriculum) : undefined });

function duplicateTitle(error: unknown) {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === '23505';
}

export class PostgresDocumentTypes implements DocumentTypeRepository {
  constructor(private readonly store: StudioStore) {}

  async list() {
    return (await this.store.all<Row>('SELECT * FROM document_types WHERE archived = 0 ORDER BY lower(title), id')).map(
      view,
    );
  }

  async find(id: string) {
    const row = await this.store.one<Row>('SELECT * FROM document_types WHERE id = $1', id);
    return row && view(row);
  }

  sourceChunks(sourceId: string) {
    return this.store.all<CurriculumChunk & { sourceName: string }>(
      `SELECT c.id, c.source_id AS "sourceId", c.ordinal, c.text, s.name AS "sourceName" FROM chunks c
       JOIN sources s ON s.id = c.source_id
       WHERE s.id = $1 AND s.owner_id = studio_actor() AND s.status = 'ready' AND NOT s.archived
       AND s.material_id IS NULL ORDER BY c.ordinal LIMIT 250`, sourceId,
    );
  }

  async startGuidanceRun(input: { id: string; sourceId: string; sourceName: string; title: string; model: string;
    parameters: { temperature: number; seed: number; numPredict: number } }) {
    await this.store.run(
      `INSERT INTO document_type_guidance_runs (id, source_id, source_name, title, stage, model, parameters)
       VALUES ($1, $2, $3, $4, 'generating', $5, $6)`, input.id, input.sourceId, input.sourceName,
      input.title, input.model, encode(input.parameters),
    );
  }

  async finishGuidanceRun(id: string, outcome: { stage: 'succeeded' | 'failed'; duration: number;
    usage?: { input?: number; output?: number }; guidance?: string; error?: string }) {
    await this.store.run(
      `UPDATE document_type_guidance_runs SET stage = $2, duration = $3, usage = $4, guidance = $5, error = $6 WHERE id = $1`,
      id, outcome.stage, outcome.duration, outcome.usage ? encode(outcome.usage) : null,
      outcome.guidance ?? null, outcome.error ?? null,
    );
  }

  async addGuidanceRequest(id: string, request: ModelRequest) {
    await this.store.run(
      `UPDATE document_type_guidance_runs SET model_requests = model_requests || $2::jsonb WHERE id = $1`,
      id, encode([request]),
    );
  }

  selectedChunks(ids: string[]) {
    return this.store.all<CurriculumChunk>(
      `SELECT c.id, c.source_id AS "sourceId", c.ordinal, c.text FROM chunks c
       JOIN sources s ON s.id = c.source_id
       WHERE c.id = ANY($1::uuid[]) AND s.owner_id = studio_actor() AND s.status = 'ready'
       AND NOT s.archived AND s.material_id IS NULL ORDER BY s.position, c.ordinal`, ids,
    );
  }

  ownedCitations(ids: string[]) {
    return this.store.all<{ id: string; sourceId: string }>(
      `SELECT c.id, c.source_id AS "sourceId" FROM chunks c JOIN sources s ON s.id = c.source_id
       WHERE c.id = ANY($1::uuid[]) AND s.owner_id = studio_actor()`, ids,
    );
  }

  async insert(id: string, input: DocumentTypeInput) {
    try {
      await this.store.run(
        'INSERT INTO document_types (id, title, guidance, audience, updated, curriculum) VALUES ($1, $2, $3, $4, $5, $6)',
        id,
        input.title,
        input.guidance,
        input.audience,
        now(),
        input.curriculum ? encode(input.curriculum) : null,
      );
      return 'created' as const;
    } catch (error) {
      if (duplicateTitle(error)) return 'duplicate' as const;
      throw error;
    }
  }

  async update(id: string, input: DocumentTypeUpdate) {
    try {
      const changed = await this.store.run(
        'UPDATE document_types SET title = $1, guidance = $2, audience = $3, archived = $4, updated = $5, curriculum = COALESCE($6, curriculum), edit = edit + 1 WHERE id = $7 AND edit = $8',
        input.title,
        input.guidance,
        input.audience,
        Number(input.archived),
        now(),
        input.curriculum ? encode(input.curriculum) : null,
        id,
        input.edit,
      );
      return changed.changes ? 'updated' as const : 'stale' as const;
    } catch (error) {
      if (duplicateTitle(error)) return 'duplicate' as const;
      throw error;
    }
  }
}
