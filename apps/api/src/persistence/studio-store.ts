import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { PostgresDatabase } from './postgres-database';
import { PostgresDocuments } from './postgres-documents';
import { PostgresSources } from './postgres-sources';

export { migrationFiles } from './postgres-database';
export { decode, encode, now } from './postgres-values';

export class StudioStore {
  readonly data: string;
  readonly documents: PostgresDocuments;
  readonly sources: PostgresSources;
  private readonly db: PostgresDatabase;

  private constructor(data: string, databaseUrl: string, schema: string) {
    this.db = new PostgresDatabase(databaseUrl, schema);
    this.data = resolve(data);
    this.sources = new PostgresSources(this.db);
    this.documents = new PostgresDocuments(this.db, this.sources);
  }

  static async connect(data: string, databaseUrl: string, schema: string) {
    const store = new StudioStore(data, databaseUrl, schema);
    try {
      mkdirSync(join(store.data, 'uploads'), { recursive: true });
      await store.db.initialize();
      return store;
    } catch (error) {
      await store.close();
      throw error;
    }
  }

  static async withNewSchema(
    data: string,
    databaseUrl: string,
    schema: string,
    work: (store: StudioStore) => Promise<void>,
  ) {
    const store = new StudioStore(data, databaseUrl, schema);
    try {
      await store.db.provisionNewSchema(() => work(store));
    } finally {
      await store.close();
    }
  }

  close() {
    return this.db.close();
  }

  asUser<T>(userId: string, work: () => T): T {
    return this.db.asUser(userId, work);
  }

  asSystem<T>(work: () => T): T {
    return this.db.asSystem(work);
  }

  onModuleDestroy() {
    return this.close();
  }

  run(sql: string, ...values: unknown[]) {
    return this.db.run(sql, ...values);
  }

  one<T>(sql: string, ...values: unknown[]) {
    return this.db.one<T>(sql, ...values);
  }

  all<T>(sql: string, ...values: unknown[]) {
    return this.db.all<T>(sql, ...values);
  }

  transaction<T>(work: () => Promise<T>) {
    return this.db.transaction(work);
  }

  file(id: string) {
    return join(this.data, 'uploads', id);
  }
}
