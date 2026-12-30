import { uuid, type Assessment, type Job, type Settings } from '../../../../libs/contracts/src/index';
import { ApplicationError } from '../application-error';
import { decode, encode, type StudioStore } from '../persistence/studio-store';
import type { GenerationInput, GenerationJob, GenerationJobs, JobClaim } from './generation-jobs';

interface JobRow {
  id: string;
  doc_id: string;
  input: string;
  base_edit: number;
  created: string;
  started: string | null;
  stage: Job['stage'];
  audit: string;
}

const activeStages = "('retrieving', 'generating', 'validating')";

function jobFromRow(row: JobRow): GenerationJob {
  return {
    id: row.id,
    documentId: row.doc_id,
    input: decode(row.input),
    baseEdit: row.base_edit,
    created: row.created,
    started: row.started,
    stage: row.stage,
    audit: decode(row.audit),
  };
}

export class PostgresGenerationJobs implements GenerationJobs {
  constructor(private readonly store: StudioStore) {}

  transaction<T>(work: () => Promise<T>) {
    return this.store.transaction(work);
  }

  document(id: string, lock?: boolean) {
    return this.store.documents.document(id, lock);
  }

  async sources(id: string) {
    return (await this.store.sources.rows(id)).map(({ id, name, type, status, chunks, archived }) => ({
      id,
      name,
      type,
      status,
      chunks,
      archived,
    }));
  }

  chunks(sourceId: string) {
    return this.store.sources.chunks(sourceId);
  }

  async classroomSubject(id: string) {
    const classroom = await this.store.one<{ subject: string }>(
      'SELECT c.subject FROM documents d JOIN classrooms c ON c.id = d.class_id WHERE d.id = $1',
      id,
    );
    return classroom?.subject;
  }

  async list(id: string) {
    await this.store.documents.document(id);
    const rows = await this.store.all<{ audit: string }>(
      'SELECT audit FROM jobs WHERE doc_id = $1 ORDER BY created DESC, position DESC',
      id,
    );
    return rows.map((row) => decode<Job>(row.audit));
  }

  async detail(id: string, jobId: string): Promise<Job> {
    if (!uuid.safeParse(id).success || !uuid.safeParse(jobId).success)
      throw new ApplicationError('missing', 'Generation attempt was not found.');
    const row = await this.store.one<{ audit: string }>('SELECT audit FROM jobs WHERE doc_id = $1 AND id = $2', id, jobId);
    if (!row) throw new ApplicationError('missing', 'Generation attempt was not found.');
    return decode(row.audit);
  }

  async discardPreview(id: string, jobId: string): Promise<boolean> {
    const result = await this.store.run(
      `UPDATE jobs SET audit = (audit::jsonb - 'preview' - 'taskBase')::json
       WHERE doc_id = $1 AND id = $2 AND stage = 'succeeded' AND audit->'preview' IS NOT NULL`,
      id,
      jobId,
    );
    return result.changes === 1;
  }

  async findRequest(id: string, key: string) {
    const row = await this.store.one<JobRow>('SELECT * FROM jobs WHERE doc_id = $1 AND request_key = $2', id, key);
    return row && jobFromRow(row);
  }

  async insert(id: string, key: string, edit: number, input: GenerationInput, audit: Job) {
    await this.store.run(
      'INSERT INTO jobs (id, doc_id, request_key, input, base_edit, created, stage, audit) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
      audit.id,
      id,
      key,
      encode(input),
      edit,
      audit.created,
      audit.stage,
      encode(audit),
    );
  }

  async active() {
    return (await this.store.all<JobRow>(`SELECT * FROM jobs WHERE stage IN ${activeStages}`)).map(jobFromRow);
  }

  async findActiveClaim({ id, started }: JobClaim) {
    const row = await this.store.one<JobRow>(
      `SELECT * FROM jobs WHERE id = $1 AND started = $2 AND stage IN ${activeStages}`,
      id,
      started,
    );
    return row && jobFromRow(row);
  }

  async nextQueued() {
    const row = await this.store.one<JobRow>("SELECT * FROM jobs WHERE stage = 'queued' ORDER BY created, position LIMIT 1");
    return row && jobFromRow(row);
  }

  async claim({ id, started }: JobClaim, audit: Job) {
    const { changes } = await this.store.run(
      "UPDATE jobs SET started = $1, stage = 'retrieving', audit = $2 WHERE id = $3 AND stage = 'queued'",
      started,
      encode(audit),
      id,
    );
    return changes > 0;
  }

  async requeue(job: GenerationJob) {
    await this.store.run(
      "UPDATE jobs SET stage = 'queued', audit = $1 WHERE id = $2 AND stage = 'retrieving' AND started IS NOT DISTINCT FROM $3::timestamptz",
      encode({ ...job.audit, stage: 'queued' }),
      job.id,
      job.started,
    );
  }

  async recordFailure(job: GenerationJob, audit: Job) {
    const { changes } = await this.store.run(
      `UPDATE jobs SET stage = 'failed', audit = $1 WHERE id = $2 AND started IS NOT DISTINCT FROM $3::timestamptz AND stage IN ${activeStages}`,
      encode(audit),
      job.id,
      job.started,
    );
    return changes > 0;
  }

  async write(id: string, audit: Job) {
    await this.store.run('UPDATE jobs SET stage = $1, audit = $2 WHERE id = $3', audit.stage, encode(audit), id);
  }

  async saveRevision(job: GenerationJob, draft: Assessment, settings: Settings) {
    const version = await this.store.documents.addSnapshot(job.documentId, 'AI', draft, settings, job.id);
    const updated = await this.store.documents.replaceWorking(job.documentId, job.baseEdit, draft, settings);
    return { id: version.id, updated };
  }
}
