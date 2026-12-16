import { randomUUID } from 'node:crypto';
import { uuid, type DocumentType, type DocumentTypeInput } from '../../../../libs/contracts/src/index';
import { ApplicationError } from '../application-error';

export type DocumentTypeUpdate = DocumentTypeInput & { edit: number; archived: boolean };

export interface DocumentTypeRepository {
  list(): Promise<DocumentType[]>;
  find(id: string): Promise<DocumentType | undefined>;
  insert(id: string, input: DocumentTypeInput): Promise<'created' | 'duplicate'>;
  update(id: string, input: DocumentTypeUpdate): Promise<'updated' | 'duplicate' | 'stale'>;
}

export class DocumentTypesService {
  constructor(private readonly types: DocumentTypeRepository) {}

  list() {
    return this.types.list();
  }

  private async get(id: string) {
    const type = uuid.safeParse(id).success ? await this.types.find(id) : undefined;
    if (!type) throw new ApplicationError('missing', 'Document type was not found.');
    return type;
  }

  async create(input: DocumentTypeInput) {
    const id = randomUUID();
    if ((await this.types.insert(id, input)) === 'duplicate') {
      throw new ApplicationError('conflict', 'A document type with this name already exists.');
    }
    return this.get(id);
  }

  async update(id: string, input: DocumentTypeUpdate) {
    await this.get(id);
    const result = await this.types.update(id, input);
    if (result === 'duplicate') {
      throw new ApplicationError('conflict', 'A document type with this name already exists.');
    }
    if (result === 'stale') {
      throw new ApplicationError('conflict', 'This document type changed. Reload it before saving.');
    }
    return this.get(id);
  }
}
