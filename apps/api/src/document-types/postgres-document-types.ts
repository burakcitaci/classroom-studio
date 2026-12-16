import type { DocumentType, DocumentTypeInput } from '../../../../libs/contracts/src/index';
import { StudioStore, now } from '../persistence/studio-store';
import type { DocumentTypeRepository, DocumentTypeUpdate } from './document-types.service';

type Row = Omit<DocumentType, 'archived'> & { archived: number };
const view = (row: Row): DocumentType => ({ ...row, archived: Boolean(row.archived) });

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

  async insert(id: string, input: DocumentTypeInput) {
    try {
      await this.store.run(
        'INSERT INTO document_types (id, title, guidance, audience, updated) VALUES ($1, $2, $3, $4, $5)',
        id,
        input.title,
        input.guidance,
        input.audience,
        now(),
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
        'UPDATE document_types SET title = $1, guidance = $2, audience = $3, archived = $4, updated = $5, edit = edit + 1 WHERE id = $6 AND edit = $7',
        input.title,
        input.guidance,
        input.audience,
        Number(input.archived),
        now(),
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
