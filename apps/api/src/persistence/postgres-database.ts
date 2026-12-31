import { AsyncLocalStorage } from 'node:async_hooks';
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { Pool, types, type PoolClient } from 'pg';
import { createLogger } from '../telemetry/logger';

const logger = createLogger('classroom-studio.postgres');
const migrationDirectory = resolve('apps/api/migrations');
const systemActor = '00000000-0000-0000-0000-000000000000';
const teacherRole = 'studio_teacher_runtime';

export function migrationFiles() {
  return readdirSync(migrationDirectory).filter((file) => file.endsWith('.sql')).sort();
}

export class PostgresDatabase {
  private readonly pool: Pool;
  private readonly connection = new AsyncLocalStorage<PoolClient>();
  private readonly actor = new AsyncLocalStorage<string>();

  asUser<T>(userId: string, work: () => T): T {
    return this.actor.run(userId, work);
  }

  asSystem<T>(work: () => T): T {
    return this.actor.run(systemActor, work);
  }

  constructor(
    databaseUrl: string,
    private readonly schema: string,
  ) {
    if (!/^[a-z][a-z0-9_]{0,62}$/.test(schema)) throw new Error('Use a valid PostgreSQL schema name.');
    this.pool = new Pool({
      connectionString: databaseUrl,
      max: 10,
      connectionTimeoutMillis: 5000,
      options: '-c search_path=' + schema,
      types: {
        getTypeParser: (oid, format) => {
          if (oid === 20) return (value: string) => Number(value);
          if (oid === 114) return (value: string) => value;
          if (oid === 1184) return (value: string) => new Date(value).toISOString();
          return types.getTypeParser(oid, format);
        },
      },
    });
    this.pool.on('error', () => logger.error('PostgreSQL connection interrupted. Check the local database service.'));
  }

  async initialize() {
    await this.run('CREATE SCHEMA IF NOT EXISTS "' + this.schema + '"');
    await this.transaction(() => this.migrate());
    // Guidance calls run in the API process, so an active row after restart was interrupted.
    await this.run(`UPDATE document_type_guidance_runs SET stage = 'failed', error = 'Generation was interrupted.'
      WHERE stage = 'generating'`);
  }

  provisionNewSchema(work: () => Promise<void>) {
    return this.transaction(async () => {
      if (await this.one('SELECT 1 FROM pg_namespace WHERE nspname = $1', this.schema)) {
        throw new Error('Choose a schema that does not already exist.');
      }
      await this.run('CREATE SCHEMA "' + this.schema + '"');
      await this.migrate();
      await work();
    });
  }

  private async migrate() {
    await this.run("SELECT pg_advisory_xact_lock(hashtext(current_schema()), hashtext('classroom-studio-migrations'))");
    await this.run('CREATE TABLE IF NOT EXISTS migrations (name TEXT PRIMARY KEY)');
    for (const file of migrationFiles()) {
      if (await this.one('SELECT name FROM migrations WHERE name = $1', file)) continue;
      await this.query(readFileSync(join(migrationDirectory, file), 'utf8'));
      await this.run('INSERT INTO migrations VALUES ($1)', file);
    }
  }

  close() {
    return this.pool.end();
  }

  private async query(sql: string, values: unknown[] = []) {
    const active = this.connection.getStore();
    if (active) return active.query(sql, values);
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      if (this.actor.getStore() && this.actor.getStore() !== systemActor) {
        await client.query("SELECT set_config('app.user_id', $1, true)", [this.actor.getStore()]);
        await client.query('SET LOCAL ROLE ' + teacherRole);
      }
      const result = await client.query(sql, values);
      await client.query('COMMIT');
      return result;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async run(sql: string, ...values: unknown[]) {
    const result = await this.query(sql, values);
    return { changes: result.rowCount ?? 0 };
  }

  async one<T>(sql: string, ...values: unknown[]): Promise<T | undefined> {
    return (await this.all<T>(sql, ...values))[0];
  }

  async all<T>(sql: string, ...values: unknown[]): Promise<T[]> {
    return (await this.query(sql, values)).rows as T[];
  }

  async transaction<T>(work: () => Promise<T>): Promise<T> {
    if (this.connection.getStore()) return work();
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      if (this.actor.getStore() && this.actor.getStore() !== systemActor) {
        await client.query("SELECT set_config('app.user_id', $1, true)", [this.actor.getStore()]);
        await client.query('SET LOCAL ROLE ' + teacherRole);
      }
      return await this.connection.run(client, async () => {
        const result = await work();
        await client.query('COMMIT');
        return result;
      });
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}
