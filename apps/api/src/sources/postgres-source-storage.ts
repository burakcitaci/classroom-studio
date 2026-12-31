import { randomUUID } from 'node:crypto';
import type { ClassMaterial, LibraryMaterial, Settings } from '../../../../libs/contracts/src/index';
import { encode, now, type StudioStore } from '../persistence/studio-store';
import type { ExtractedText, PendingSource, SourceCommandStorage, SourceProcessingStorage, SourceToCopy } from './source-storage';

const libraryName = 'COALESCE(m.display_name, s.name)';

export class PostgresSourceStorage implements SourceCommandStorage, SourceProcessingStorage {
  constructor(private readonly store: StudioStore) {}

  transaction<T>(work: () => Promise<T>) {
    return this.store.transaction(work);
  }

  document(id: string, lock?: boolean) {
    return this.store.documents.document(id, lock);
  }

  async exists(id: string) {
    return Boolean(await this.store.one('SELECT 1 FROM sources WHERE id = $1', id));
  }

  async insertFile(id: string, documentId: string | null, name: string, extension: string) {
    await this.store.run(
      "INSERT INTO sources (id, doc_id, name, type, file_ext, status) VALUES ($1, $2, $3, 'file', $4, 'extracting')",
      id, documentId, name, extension,
    );
  }

  async insertNote(id: string, documentId: string, name: string) {
    await this.store.run(
      "INSERT INTO sources (id, doc_id, name, type, status) VALUES ($1, $2, $3, 'note', 'ready')", id, documentId, name,
    );
  }

  async saveText(id: string, result: ExtractedText) {
    await this.store.run('UPDATE sources SET preview = $1 WHERE id = $2', result.text.slice(0, 1400), id);
    for (const [ordinal, chunk] of result.chunks.entries()) {
      await this.store.run('INSERT INTO chunks VALUES ($1, $2, $3, $4)', randomUUID(), id, ordinal, chunk);
    }
  }

  nextPending() {
    return this.store.one<PendingSource>(
      `SELECT id, doc_id AS "documentId", status, file_ext AS extension
       FROM sources WHERE status IN ('extracting', 'indexing') ORDER BY position LIMIT 1`,
    );
  }

  chunks(id: string) {
    return this.store.sources.chunks(id);
  }

  async retryIndexing(documentId: string, id: string) {
    const { changes } = await this.store.run(
      "UPDATE sources SET status = 'indexing', error = NULL WHERE doc_id = $1 AND id = $2 AND retryable = 1 AND status = 'error'",
      documentId, id,
    );
    return changes > 0;
  }

  async markIndexing(id: string) {
    await this.store.run("UPDATE sources SET status = 'indexing' WHERE id = $1", id);
  }

  async markFailed(id: string, message: string, retryable: boolean) {
    await this.store.run("UPDATE sources SET status = 'error', error = $1, retryable = $2 WHERE id = $3", message, Number(retryable), id);
  }

  async markReady(id: string) {
    await this.store.run("UPDATE sources SET status = 'ready', error = NULL, retryable = 0 WHERE id = $1", id);
  }

  availableMaterials(classId: string) {
    return this.store.all<ClassMaterial>(
      `SELECT m.source_id AS id, ${libraryName} AS name, s.type
      FROM class_materials m JOIN sources s ON m.source_id = s.id
      WHERE m.class_id = $1 AND s.status = 'ready' ORDER BY lower(${libraryName}), s.id`,
      classId,
    );
  }

  libraryMaterials(classId: string, id?: string) {
    return this.store.all<LibraryMaterial>(
      `SELECT s.id, ${libraryName} AS name, s.type, s.status, s.error,
      ARRAY(SELECT t.topic_id FROM class_material_topics t WHERE t.class_id = m.class_id AND t.source_id = s.id) AS "topicIds"
      FROM class_materials m JOIN sources s ON s.id = m.source_id
      WHERE m.class_id = $1 AND ($2::uuid IS NULL OR s.id = $2) ORDER BY lower(${libraryName}), s.id`,
      classId, id ?? null,
    );
  }

  async addMaterial(classId: string, id: string) {
    await this.store.run('INSERT INTO class_materials (class_id, source_id) VALUES ($1, $2)', classId, id);
  }

  async updateMaterialName(classId: string, id: string, name: string) {
    const { changes } = await this.store.run(
      'UPDATE class_materials SET display_name = $1 WHERE class_id = $2 AND source_id = $3', name, classId, id,
    );
    return changes > 0;
  }

  async countClassTopics(classId: string, ids: string[]) {
    return (await this.store.all('SELECT id FROM class_topics WHERE class_id = $1 AND id = ANY($2::uuid[])', classId, ids)).length;
  }

  async replaceMaterialTopics(classId: string, id: string, ids: string[]) {
    await this.store.run('DELETE FROM class_material_topics WHERE class_id = $1 AND source_id = $2', classId, id);
    await this.store.run(
      'INSERT INTO class_material_topics (class_id, source_id, topic_id) SELECT $1, $2, unnest($3::uuid[])',
      classId, id, ids,
    );
  }

  async shareMaterial(classId: string, id: string) {
    await this.store.run('INSERT INTO class_materials (class_id, source_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', classId, id);
  }

  readyMaterial(classId: string, id: string) {
    return this.store.one<SourceToCopy>(
      `SELECT s.id, ${libraryName} AS name, s.type, s.file_ext AS extension, s.preview, s.original_id AS "originalId"
       FROM class_materials m JOIN sources s ON m.source_id = s.id
       WHERE m.class_id = $1 AND m.source_id = $2 AND s.status = 'ready'`,
      classId,
      id,
    );
  }

  copyMaterial(source: SourceToCopy, documentId: string) {
    return this.store.sources.copySource(documentId, source, false, source.id);
  }

  async archive(documentId: string, id: string, settings: Settings, selectionChanged: boolean) {
    await this.store.run('UPDATE sources SET archived = true WHERE doc_id = $1 AND id = $2', documentId, id);
    await this.store.run(
      'UPDATE documents SET settings = $1, updated = $2, edit = edit + 1, ready = CASE WHEN $3 THEN 0 ELSE ready END WHERE id = $4',
      encode(settings), now(), selectionChanged, documentId,
    );
  }

  async remove(documentId: string, id: string) {
    await this.store.run('DELETE FROM class_materials WHERE source_id = $1', id);
    await this.store.run('DELETE FROM sources WHERE id = $1 AND doc_id = $2', id, documentId);
  }
}
