import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
  type OnApplicationBootstrap,
  type OnModuleDestroy,
} from '@nestjs/common';
import {
  uuid,
  type ClassMaterial,
  type ClassMaterialInput,
  type LibraryMaterial,
} from '../../../../libs/contracts/src/index';
import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';
import { unlinkSync, writeFileSync } from 'node:fs';
import { rm } from 'node:fs/promises';
import { fork } from 'node:child_process';
import { MAX_SOURCES, MAX_UPLOAD, normalize, splitText } from './extract-text';
import type { VectorIndex } from './retrieval';
import { BackgroundQueue } from '../persistence/background-queue';
import { encode, now, StudioStore, type SourceRow } from '../persistence/studio-store';
import { ProviderError } from '../providers/provider-request';
import { VECTOR_INDEX } from '../providers/providers.module';

type Extracted = { text: string; chunks: string[] };
const extensions = new Set(['.pdf', '.docx', '.txt']);
const libraryName = 'COALESCE(m.display_name, s.name)';

function extractFile(path: string, extension: string): Promise<Extracted> {
  return new Promise((resolve, reject) => {
    // Native PDF dependencies can crash a worker thread's entire host process.
    // Keep extraction in a separate, bounded process so the API stays available.
    const worker = fork(new URL('./extraction-worker.js', import.meta.url), [path, extension], {
      execArgv: ['--max-old-space-size=160'],
      stdio: ['ignore', 'ignore', 'ignore', 'ipc'],
      windowsHide: true,
    });
    const message = 'This file could not be processed within the limit. Upload a shorter text-only copy.';
    const timeout = setTimeout(() => {
      reject(new Error(message));
      worker.kill();
    }, 14_000);
    worker.once('message', (value: { result?: Extracted; error?: string }) => {
      clearTimeout(timeout);
      if (value.result) resolve(value.result);
      else reject(new Error(value.error ?? message));
    });
    worker.once('error', () => {
      clearTimeout(timeout);
      reject(new Error(message));
    });
    worker.once('exit', () => {
      clearTimeout(timeout);
      reject(new Error(message));
    });
  });
}

@Injectable()
export class SourcesService implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly queue = new BackgroundQueue('Source processing', () => this.processNext());
  constructor(
    private readonly store: StudioStore,
    @Inject(VECTOR_INDEX) private readonly index: VectorIndex,
  ) {}

  onApplicationBootstrap() {
    this.queue.wake();
  }

  onModuleDestroy() {
    this.queue.stop();
  }

  async addFile(doc: string, file: Express.Multer.File | undefined) {
    return this.get(doc, await this.storeFile(file, doc));
  }

  async addClassFile(classId: string, input: ClassMaterialInput, file: Express.Multer.File | undefined) {
    const id = await this.storeFile(file, null, { classId, ...input });
    return this.libraryMaterial(classId, id);
  }

  private async storeFile(
    file: Express.Multer.File | undefined,
    doc: string | null,
    material?: ClassMaterialInput & { classId: string },
  ) {
    if (!file || !file.size || file.size > MAX_UPLOAD)
      throw new BadRequestException('Choose a non-empty PDF, DOCX or TXT file up to 10 MB.');
    const base = file.originalname.split(/[/\\]/).at(-1) ?? '';
    const extension = extname(base).toLowerCase();
    if (!extensions.has(extension)) throw new BadRequestException('Upload a PDF, DOCX, or UTF-8 TXT file.');
    const id = randomUUID();
    let written = false;
    try {
      await this.store.transaction(async () => {
        if (doc) await this.checkCapacity(doc);
        writeFileSync(this.store.file(id), file.buffer, { flag: 'wx' });
        written = true;
        await this.store.run(
          'INSERT INTO sources (id, doc_id, name, type, file_ext, status) VALUES ($1, $2, $3, $4, $5, $6)',
          id,
          doc,
          material?.name ?? base.replace(/[\u0000-\u001F]/g, '').slice(0, 220),
          'file',
          extension,
          'extracting',
        );
        if (material) {
          await this.store.run(
            'INSERT INTO class_materials (class_id, source_id) VALUES ($1, $2)',
            material.classId,
            id,
          );
          await this.setMaterialTopics(material.classId, id, material.topicIds);
        }
      });
    } catch (error) {
      if (written) unlinkSync(this.store.file(id));
      throw error;
    }
    this.queue.wake();
    return id;
  }

  async addNote(doc: string, name: string, input: string) {
    const id = randomUUID();
    const text = normalize(input);
    let chunks: string[];
    try {
      chunks = splitText(text);
    } catch {
      throw new BadRequestException(
        'These notes contain too many passages. Combine short paragraphs or paste a shorter extract.',
      );
    }
    if (!chunks.length) throw new BadRequestException('Paste some readable notes first.');
    await this.store.transaction(async () => {
      await this.checkCapacity(doc);
      await this.store.run(
        'INSERT INTO sources (id, doc_id, name, type, status) VALUES ($1, $2, $3, $4, $5)',
        id,
        doc,
        name,
        'note',
        'ready',
      );
      await this.storeText(id, { text, chunks });
    });
    return this.get(doc, id);
  }

  async retry(doc: string, id: string) {
    if (!uuid.safeParse(doc).success || !uuid.safeParse(id).success) {
      throw new BadRequestException(
        'Only failed indexing can be retried. For extraction errors, upload a readable copy.',
      );
    }
    if (
      !(
        await this.store.run(
          "UPDATE sources SET status = 'indexing', error = NULL WHERE doc_id = $1 AND id = $2 AND retryable = 1 AND status = 'error'",
          doc,
          id,
        )
      ).changes
    ) {
      throw new BadRequestException(
        'Only failed indexing can be retried. For extraction errors, upload a readable copy.',
      );
    }
    this.queue.wake();
    return this.get(doc, id);
  }

  private async processNext(): Promise<boolean> {
    const source = await this.store.one<SourceRow>(
      "SELECT * FROM sources WHERE status IN ('extracting', 'indexing') ORDER BY position LIMIT 1",
    );
    if (!source) return false;
    if (source.status === 'extracting') {
      await this.extract(source);
      return true;
    }
    await this.indexSource(source);
    return true;
  }

  private async extract(source: SourceRow) {
    let result: Extracted;
    try {
      result = await extractFile(this.store.file(source.id), source.file_ext!);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Upload a fresh copy of this file.';
      await this.store.run("UPDATE sources SET status = 'error', error = $1 WHERE id = $2", message, source.id);
      return;
    }
    await this.store.transaction(async () => {
      await this.storeText(source.id, result);
      await this.store.run("UPDATE sources SET status = 'indexing' WHERE id = $1", source.id);
    });
  }

  private async indexSource(source: SourceRow) {
    if (source.doc_id) {
      const chunks = await this.store.chunks(source.id);
      try {
        await this.index.prepare(source.doc_id, source.id, chunks);
      } catch (error) {
        const message =
          error instanceof ProviderError
            ? error.message
            : 'The index could not be built. Check Ollama and Qdrant, then retry.';
        await this.store.run(
          "UPDATE sources SET status = 'error', error = $1, retryable = 1 WHERE id = $2",
          message,
          source.id,
        );
        return;
      }
    }
    await this.store.run("UPDATE sources SET status = 'ready', error = NULL, retryable = 0 WHERE id = $1", source.id);
  }

  private async storeText(id: string, result: Extracted) {
    await this.store.run('UPDATE sources SET preview = $1 WHERE id = $2', result.text.slice(0, 1400), id);
    for (const [ordinal, chunk] of result.chunks.entries()) {
      await this.store.run('INSERT INTO chunks VALUES ($1, $2, $3, $4)', randomUUID(), id, ordinal, chunk);
    }
  }

  private async checkCapacity(doc: string) {
    const current = await this.store.document(doc, true);
    if (current.sources.filter((source) => !source.archived).length >= MAX_SOURCES) {
      throw new BadRequestException('This document has reached its source limit. Archive an unused source first.');
    }
  }

  async materials(doc: string): Promise<ClassMaterial[]> {
    const current = await this.store.document(doc);
    if (!current.context) return [];
    return this.store.all<ClassMaterial>(
      `SELECT m.source_id AS id, ${libraryName} AS name, s.type
      FROM class_materials m JOIN sources s ON m.source_id = s.id
      WHERE m.class_id = $1 AND s.status = 'ready' ORDER BY lower(${libraryName}), s.id`,
      current.context.classId,
    );
  }

  libraryMaterials(classId: string, id?: string) {
    return this.store.all<LibraryMaterial>(
      `SELECT s.id, ${libraryName} AS name, s.type, s.status, s.error,
      ARRAY(SELECT t.topic_id FROM class_material_topics t WHERE t.class_id = m.class_id AND t.source_id = s.id) AS "topicIds"
      FROM class_materials m JOIN sources s ON s.id = m.source_id
      WHERE m.class_id = $1 AND ($2::uuid IS NULL OR s.id = $2) ORDER BY lower(${libraryName}), s.id`,
      classId,
      id ?? null,
    );
  }

  async updateClassMaterial(classId: string, id: string, input: ClassMaterialInput) {
    if (!uuid.safeParse(id).success) throw new NotFoundException('Material was not found in this class.');
    return this.store.transaction(async () => {
      if (
        !(
          await this.store.run(
            'UPDATE class_materials SET display_name = $1 WHERE class_id = $2 AND source_id = $3',
            input.name,
            classId,
            id,
          )
        ).changes
      ) {
        throw new NotFoundException('Material was not found in this class.');
      }
      await this.setMaterialTopics(classId, id, input.topicIds);
      return this.libraryMaterial(classId, id);
    });
  }

  private async libraryMaterial(classId: string, id: string) {
    const [material] = await this.libraryMaterials(classId, id);
    if (!material) throw new NotFoundException('Material was not found in this class.');
    return material;
  }

  private async setMaterialTopics(classId: string, id: string, topicIds: string[]) {
    const ids = [...new Set(topicIds)];
    const topics = await this.store.all<{ id: string }>(
      'SELECT id FROM class_topics WHERE class_id = $1 AND id = ANY($2::uuid[])',
      classId,
      ids,
    );
    if (topics.length !== ids.length) throw new BadRequestException('Choose topics from this class.');
    await this.store.run('DELETE FROM class_material_topics WHERE class_id = $1 AND source_id = $2', classId, id);
    await this.store.run(
      'INSERT INTO class_material_topics (class_id, source_id, topic_id) SELECT $1, $2, unnest($3::uuid[])',
      classId,
      id,
      ids,
    );
  }

  async shareMaterial(doc: string, id: string) {
    await this.store.transaction(async () => {
      const current = await this.store.document(doc, true);
      const source = (await this.store.sourceRows(doc)).find((item) => item.id === id);
      if (!current.context || !source || source.archived || source.status !== 'ready') {
        throw new BadRequestException('Choose a ready source in a document filed under a class.');
      }
      await this.store.run(
        'INSERT INTO class_materials (class_id, source_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        current.context.classId,
        source.material_id ?? source.id,
      );
    });
    return this.materials(doc);
  }

  async attachMaterial(doc: string, id: string) {
    const sourceId = await this.store.transaction(async () => {
      const current = await this.store.document(doc, true);
      const source =
        current.context &&
        uuid.safeParse(id).success &&
        (await this.store.one<SourceRow>(
          `SELECT s.*, ${libraryName} AS name FROM class_materials m JOIN sources s ON m.source_id = s.id
         WHERE m.class_id = $1 AND m.source_id = $2 AND s.status = 'ready'`,
          current.context.classId,
          id,
        ));
      if (!source) throw new NotFoundException('Material was not found in this class.');
      const existing = current.sources.find((item) => !item.archived && (item.id === id || item.materialId === id));
      if (existing) return existing.id;
      await this.checkCapacity(doc);
      return this.store.copySource(doc, source, false, id);
    });
    return this.get(doc, sourceId);
  }

  async archive(doc: string, id: string, edit: number) {
    return this.store.transaction(async () => {
      const current = await this.store.document(doc, true);
      if (current.edit !== edit)
        throw new ConflictException('This document changed. Reload it before archiving a source.');
      const source = current.sources.find((item) => item.id === id);
      if (!source) throw new NotFoundException('Source was not found.');
      if (source.archived) return current;
      const sources = current.settings.sources.filter((item) => item.id !== id);
      const settings = { ...current.settings, sources };
      await this.store.run('UPDATE sources SET archived = true WHERE doc_id = $1 AND id = $2', doc, id);
      await this.store.run(
        'UPDATE documents SET settings = $1, updated = $2, edit = edit + 1, ready = CASE WHEN $3 THEN 0 ELSE ready END WHERE id = $4',
        encode(settings),
        now(),
        sources.length !== current.settings.sources.length,
        doc,
      );
      return this.store.document(doc);
    });
  }

  private async get(doc: string, id: string) {
    const source = (await this.store.document(doc)).sources.find((item) => item.id === id);
    if (!source) throw new NotFoundException('Source was not found.');
    return source;
  }

  async remove(doc: string, id: string) {
    // Keep authoritative excerpts while active jobs or historical snapshots may refer to them.
    // Removal is reserved for files that failed extraction before any excerpts existed.
    return this.store.transaction(async () => {
      const current = await this.store.document(doc, true);
      const source = current.sources.find((item) => item.id === id);
      if (!source) throw new NotFoundException('Source was not found.');
      if (source.type !== 'file' || source.status !== 'error' || source.retryable)
        throw new BadRequestException('Only unreadable files can be removed.');
      if (current.settings.sources.some((item) => item.id === id)) {
        throw new BadRequestException('Unselect the file before removing it.');
      }
      await this.store.run('DELETE FROM sources WHERE id = $1 AND doc_id = $2', id, doc);
      try {
        await rm(this.store.file(id), { force: true });
      } catch (error) {
        throw new ServiceUnavailableException('Could not remove the file. Check the local data directory and try again.', {
          cause: error,
        });
      }
      return source;
    });
  }
}
