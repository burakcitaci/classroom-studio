import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';
import { uuid, type ClassMaterialInput } from '../../../../libs/contracts/src/index';
import { ApplicationError, ProviderError } from '../application-error';
import type { VectorIndex } from './retrieval';
import type { SourceCommandStorage, SourceFiles, Upload } from './source-storage';
import { MAX_SOURCES, MAX_UPLOAD, normalize, splitText } from './source-text';

const extensions = new Set(['.pdf', '.docx', '.txt']);

export class SourcesService {
  constructor(
    private readonly store: SourceCommandStorage,
    private readonly files: Pick<SourceFiles, 'write' | 'remove'>,
    private readonly index: Pick<VectorIndex, 'removeDocument'>,
  ) {}

  async addFile(doc: string, file: Upload | undefined) {
    const current = await this.store.document(doc);
    const name = file?.name.split(/[/\\]/).at(-1)?.replace(/\.[^.]+$/, '').slice(0, 220) ?? '';
    const material = current.context ? { classId: current.context.classId, name, topicIds: [] } : undefined;
    return this.get(doc, await this.storeFile(file, doc, material));
  }

  async addClassFile(classId: string, input: ClassMaterialInput, file: Upload | undefined) {
    const id = await this.storeFile(file, null, { classId, ...input });
    return this.libraryMaterial(classId, id);
  }

  addLibraryFile(file: Upload | undefined) {
    return this.storeFile(file, null);
  }

  removeLibraryFile(id: string) { return this.files.remove(id); }

  private async storeFile(
    file: Upload | undefined,
    doc: string | null,
    material?: ClassMaterialInput & { classId: string },
  ) {
    if (!file || !file.size || file.size > MAX_UPLOAD)
      throw new ApplicationError('invalid', 'Choose a non-empty PDF, DOCX or TXT file up to 10 MB.');
    const base = file.name.split(/[/\\]/).at(-1) ?? '';
    const extension = extname(base).toLowerCase();
    if (!extensions.has(extension)) throw new ApplicationError('invalid', 'Upload a PDF, DOCX, or UTF-8 TXT file.');
    const id = randomUUID();
    let written = false;
    try {
      await this.store.transaction(async () => {
        if (doc) await this.checkCapacity(doc);
        this.files.write(id, file.content);
        written = true;
        await this.store.insertFile(id, doc, material?.name ?? base.replace(/[\u0000-\u001F]/g, '').slice(0, 220), extension);
        if (material) {
          await this.store.addMaterial(material.classId, id);
          await this.setMaterialTopics(material.classId, id, material.topicIds);
        }
      });
    } catch (error) {
      if (!written) throw error;
      // A lost commit acknowledgment can leave a committed row. Keep its file.
      const exists = await this.store.exists(id).catch(() => undefined);
      if (exists) return id;
      if (exists === false) await this.files.remove(id);
      throw error;
    }
    return id;
  }

  async addNote(doc: string, name: string, input: string) {
    const id = randomUUID();
    const text = normalize(input);
    let chunks: string[];
    try {
      chunks = splitText(text);
    } catch {
      throw new ApplicationError(
        'invalid',
        'These notes contain too many passages. Combine short paragraphs or paste a shorter extract.',
      );
    }
    if (!chunks.length) throw new ApplicationError('invalid', 'Paste some readable notes first.');
    await this.store.transaction(async () => {
      await this.checkCapacity(doc);
      await this.store.insertNote(id, doc, name);
      await this.store.saveText(id, { text, chunks });
    });
    return this.get(doc, id);
  }

  async retry(doc: string, id: string) {
    if (!uuid.safeParse(doc).success || !uuid.safeParse(id).success || !(await this.store.retryIndexing(doc, id))) {
      throw new ApplicationError('invalid', 'Only failed indexing can be retried. For extraction errors, upload a readable copy.');
    }
    return this.get(doc, id);
  }

  private async checkCapacity(doc: string) {
    const current = await this.store.document(doc, true);
    if (current.sources.filter((source) => !source.archived).length >= MAX_SOURCES) {
      throw new ApplicationError('invalid', 'This document has reached its source limit. Archive an unused source first.');
    }
  }

  async materials(doc: string) {
    const current = await this.store.document(doc);
    return current.context ? this.store.availableMaterials(current.context.classId) : [];
  }

  libraryMaterials(classId: string, id?: string) {
    return this.store.libraryMaterials(classId, id);
  }

  async updateClassMaterial(classId: string, id: string, input: ClassMaterialInput) {
    if (!uuid.safeParse(id).success) throw new ApplicationError('missing', 'Material was not found in this class.');
    return this.store.transaction(async () => {
      if (!(await this.store.updateMaterialName(classId, id, input.name))) {
        throw new ApplicationError('missing', 'Material was not found in this class.');
      }
      await this.setMaterialTopics(classId, id, input.topicIds);
      return this.libraryMaterial(classId, id);
    });
  }

  private async libraryMaterial(classId: string, id: string) {
    const [material] = await this.libraryMaterials(classId, id);
    if (!material) throw new ApplicationError('missing', 'Material was not found in this class.');
    return material;
  }

  private async setMaterialTopics(classId: string, id: string, topicIds: string[]) {
    const ids = [...new Set(topicIds)];
    if ((await this.store.countClassTopics(classId, ids)) !== ids.length) {
      throw new ApplicationError('invalid', 'Choose topics from this class.');
    }
    await this.store.replaceMaterialTopics(classId, id, ids);
  }

  async shareMaterial(doc: string, id: string) {
    await this.store.transaction(async () => {
      const current = await this.store.document(doc, true);
      const source = current.sources.find((item) => item.id === id);
      if (!current.context || !source || source.archived || source.status !== 'ready') {
        throw new ApplicationError('invalid', 'Choose a ready source in a document filed under a class.');
      }
      await this.store.shareMaterial(current.context.classId, source.materialId ?? source.id);
    });
    return this.materials(doc);
  }

  async attachMaterial(doc: string, id: string) {
    const sourceId = await this.store.transaction(async () => {
      const current = await this.store.document(doc, true);
      const classId = current.context?.classId;
      const material = classId && uuid.safeParse(id).success ? await this.store.readyMaterial(classId, id) : undefined;
      if (!material) {
        throw new ApplicationError('missing', 'Material was not found in this class.');
      }
      const existing = current.sources.find((item) => !item.archived && (item.id === id || item.materialId === id));
      if (existing) return existing.id;
      await this.checkCapacity(doc);
      return this.store.copyMaterial(material, doc);
    });
    return this.get(doc, sourceId);
  }

  async archive(doc: string, id: string, edit: number) {
    return this.store.transaction(async () => {
      const current = await this.store.document(doc, true);
      if (current.edit !== edit)
        throw new ApplicationError('conflict', 'This document changed. Reload it before archiving a source.');
      const source = current.sources.find((item) => item.id === id);
      if (!source) throw new ApplicationError('missing', 'Source was not found.');
      if (source.archived) return current;
      const sources = current.settings.sources.filter((item) => item.id !== id);
      const settings = { ...current.settings, sources };
      await this.store.archive(doc, id, settings, sources.length !== current.settings.sources.length);
      return this.store.document(doc);
    });
  }

  private async get(doc: string, id: string) {
    const source = (await this.store.document(doc)).sources.find((item) => item.id === id);
    if (!source) throw new ApplicationError('missing', 'Source was not found.');
    return source;
  }

  async remove(doc: string, id: string) {
    // Keep authoritative excerpts while active jobs or historical snapshots may refer to them.
    // Removal is reserved for files that failed extraction before any excerpts existed.
    return this.store.transaction(async () => {
      const current = await this.store.document(doc, true);
      const source = current.sources.find((item) => item.id === id);
      if (!source) throw new ApplicationError('missing', 'Source was not found.');
      if (source.type !== 'file' || source.status !== 'error' || source.retryable)
        throw new ApplicationError('invalid', 'Only unreadable files can be removed.');
      if (current.settings.sources.some((item) => item.id === id)) {
        throw new ApplicationError('invalid', 'Unselect the file before removing it.');
      }
      await this.store.remove(doc, id);
      try {
        await this.files.remove(id);
      } catch {
        throw new ApplicationError('unavailable', 'Could not remove the file. Check the local data directory and try again.');
      }
      return source;
    });
  }

  async removeFiles(ids: readonly string[]) {
    try {
      for (const id of ids) await this.files.remove(id);
    } catch {
      throw new ApplicationError('unavailable', 'Could not remove the source files. Check the local data directory and try again.');
    }
  }

  async removeDocumentIndex(docId: string, sourceIds: readonly string[]) {
    try {
      await this.index.removeDocument(docId, sourceIds);
    } catch (error) {
      if (error instanceof ProviderError) throw new ApplicationError('unavailable', error.message);
      throw error;
    }
  }
}
