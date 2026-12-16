import type { ClassMaterial, LibraryMaterial, Settings, Source, StudioDocument } from '../../../../libs/contracts/src/index';
import type { Passage } from './retrieval';

export interface Upload {
  name: string;
  size: number;
  content: Buffer;
}

export interface ExtractedText {
  text: string;
  chunks: string[];
}

export interface SourceFiles {
  write(id: string, content: Buffer): void;
  remove(id: string): Promise<void>;
  extract(id: string, extension: string): Promise<ExtractedText>;
}

export interface PendingSource {
  id: string;
  documentId: string | null;
  status: 'extracting' | 'indexing';
  extension: string | null;
}

export interface SourceToCopy {
  id: string;
  name: string;
  type: Source['type'];
  extension: string | null;
  preview: string;
  originalId: string | null;
}

interface SourceTransactions {
  transaction<T>(work: () => Promise<T>): Promise<T>;
  saveText(id: string, text: ExtractedText): Promise<void>;
}

export interface SourceProcessingStorage extends SourceTransactions {
  nextPending(): Promise<PendingSource | undefined>;
  chunks(id: string): Promise<Passage[]>;
  markIndexing(id: string): Promise<void>;
  markFailed(id: string, message: string, retryable: boolean): Promise<void>;
  markReady(id: string): Promise<void>;
}

export interface SourceCommandStorage extends SourceTransactions {
  document(id: string, lock?: boolean): Promise<StudioDocument>;
  exists(id: string): Promise<boolean>;
  insertFile(id: string, documentId: string | null, name: string, extension: string): Promise<void>;
  insertNote(id: string, documentId: string, name: string): Promise<void>;
  retryIndexing(documentId: string, id: string): Promise<boolean>;
  availableMaterials(classId: string): Promise<ClassMaterial[]>;
  libraryMaterials(classId: string, id?: string): Promise<LibraryMaterial[]>;
  addMaterial(classId: string, id: string): Promise<void>;
  updateMaterialName(classId: string, id: string, name: string): Promise<boolean>;
  countClassTopics(classId: string, ids: string[]): Promise<number>;
  replaceMaterialTopics(classId: string, id: string, ids: string[]): Promise<void>;
  shareMaterial(classId: string, id: string): Promise<void>;
  readyMaterial(classId: string, id: string): Promise<SourceToCopy | undefined>;
  copyMaterial(source: SourceToCopy, documentId: string): Promise<string>;
  archive(documentId: string, id: string, settings: Settings, selectionChanged: boolean): Promise<void>;
  remove(documentId: string, id: string): Promise<void>;
}
