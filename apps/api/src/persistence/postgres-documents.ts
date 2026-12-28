import { randomUUID } from 'node:crypto';
import {
  uuid,
  documentKind,
  canRepairDraft,
  settingsSchema,
  type Assessment,
  type DocumentActivity,
  type DocumentContextInput,
  type DocumentPage,
  type DocumentSearch,
  type DocumentSummary,
  type Job,
  type JobSummary,
  type Revision,
  type Settings,
  type Source,
  type StudioDocument,
} from '../../../../libs/contracts/src/index';
import { ApplicationError } from '../application-error';
import type { PostgresDatabase } from './postgres-database';
import type { PostgresSources } from './postgres-sources';
import { decode, encode, now } from './postgres-values';

interface DocumentRow {
  id: string;
  updated: string;
  edit: number;
  ready: number;
  settings: string;
  draft: string | null;
}
interface ContextRow {
  class_id: string | null;
  class_title: string | null;
  lesson_id: string | null;
  lesson_title: string | null;
}
const documentFields = 'd.*, c.title AS class_title, l.title AS lesson_title';
const documentFrom =
  'FROM documents d LEFT JOIN classrooms c ON c.id = d.class_id LEFT JOIN lessons l ON l.id = d.lesson_id';
const documentQuery = 'SELECT ' + documentFields + ' ' + documentFrom;
const retainedSourceIds = `WITH RECURSIVE retained(id) AS (
  SELECT s.id
  FROM sources s
  WHERE s.doc_id = $1 AND (
    EXISTS (SELECT 1 FROM class_materials m WHERE m.source_id = s.id)
    OR EXISTS (
      SELECT 1 FROM sources linked
      WHERE linked.doc_id IS DISTINCT FROM $1
        AND (linked.original_id = s.id OR linked.material_id = s.id)
    )
  )
  UNION
  SELECT parent.id
  FROM sources parent
  JOIN sources child ON child.original_id = parent.id OR child.material_id = parent.id
  JOIN retained ON retained.id = child.id
  WHERE parent.doc_id = $1
)
SELECT id FROM retained`;
const contextView = (row: ContextRow) =>
  row.class_id && row.class_title
    ? { classId: row.class_id, classTitle: row.class_title, lessonId: row.lesson_id, lessonTitle: row.lesson_title }
    : null;

interface RevisionRow {
  name: string;
  name_edit: number;
  id: string;
  number: number;
  version_label: string | null;
  kind: Revision['kind'];
  created: string;
  settings: string;
  draft: string;
  job_id: string | null;
}

export class PostgresDocuments {
  constructor(
    private readonly db: PostgresDatabase,
    private readonly sources: PostgresSources,
  ) {}

  async create(settings: Settings, context?: DocumentContextInput) {
    const id = randomUUID();
    await this.db.run(
      'INSERT INTO documents (id, updated, settings, class_id, lesson_id) VALUES ($1, $2, $3, $4, $5)',
      id,
      now(),
      encode(settings),
      context?.classId ?? null,
      context?.lessonId ?? null,
    );
    return this.document(id);
  }

  async list(classId?: string): Promise<DocumentSummary[]> {
    const order = ' ORDER BY d.updated DESC LIMIT 250';
    const rows = classId
      ? await this.db.all<DocumentRow & ContextRow>(documentQuery + ' WHERE d.class_id = $1' + order, classId)
      : await this.db.all<DocumentRow & ContextRow>(documentQuery + order);
    return rows.map((row) => this.summary(row));
  }

  async searchDocuments(search: DocumentSearch): Promise<DocumentPage> {
    const brief = "d.settings->'brief'";
    const kind = `COALESCE(${brief}->'documentType'->>'title', ${brief}->>'kind')`;
    const title = `COALESCE(d.draft->>'title',
      CASE WHEN NULLIF(${brief}->>'topics', '') IS NOT NULL THEN (${brief}->>'topics') || ' · ' || ${kind} END,
      NULLIF(${brief}->>'subject', ''), NULLIF(left(${brief}->>'brief', 75), ''), 'Untitled ' || lower(${kind}))`;
    const status = "CASE WHEN d.ready = 1 THEN 'Ready' WHEN d.draft IS NOT NULL THEN 'Draft' ELSE 'Planning' END";
    const orderBy = { title: `lower(${title})`, type: `lower(${kind})`, status, updated: 'd.updated' };
    const order = orderBy[search.sort ?? 'updated'];
    const direction = search.direction === 'ascending' ? 'ASC' : 'DESC';
    const size = search.pageSize ?? 50;
    const select = search.pageSize
      ? 'SELECT ' + documentFields + ', COUNT(*) OVER () AS total ' + documentFrom
      : documentQuery;
    const rows = await this.db.all<DocumentRow & ContextRow & { total?: number }>(
      select +
        ` WHERE
      ($1 = '' OR strpos(lower(concat_ws(' ', ${title}, ${brief}->>'subject', ${brief}->>'grade', c.title, l.title)), lower($1)) > 0)
      AND ($2::text IS NULL OR ${brief}->'documentType'->>'id' = $2 OR ${brief}->>'kind' = $2)
      AND ($3::text IS NULL OR ${status} = $3)
      AND ($4::text IS NULL OR d.class_id::text = $4 OR ($4 = 'unfiled' AND d.class_id IS NULL))
      ORDER BY ${order} ${direction}, d.id DESC LIMIT $5 OFFSET $6`,
      search.query,
      search.type ?? null,
      search.status ?? null,
      search.classId ?? null,
      size + 1,
      (search.page - 1) * size,
    );
    return {
      items: rows.slice(0, size).map((row) => this.summary(row)),
      hasMore: rows.length > size,
      ...(search.pageSize ? { total: rows[0]?.total ?? 0 } : {}),
    };
  }

  private summary(row: DocumentRow & ContextRow): DocumentSummary {
    const { brief } = decode<Settings>(row.settings);
    const draft = row.draft ? decode<Assessment>(row.draft) : null;
    const context = contextView(row);
    const topics = brief.topics.length > 100 ? brief.topics.slice(0, 99).trimEnd() + '…' : brief.topics;
    const plannedTitle = topics ? topics + ' · ' + documentKind(brief) : brief.subject || brief.brief.slice(0, 75);
    return {
      id: row.id,
      updated: row.updated,
      context,
      title: draft?.title ?? (plannedTitle || 'Untitled ' + documentKind(brief).toLowerCase()),
      kind: brief.kind,
      documentType: brief.documentType,
      subject: brief.subject,
      grade: brief.grade,
      language: brief.language,
      status: row.ready ? 'Ready' : draft ? 'Draft' : 'Planning',
    };
  }

  async sourceFilesToDelete(id: string) {
    const retained = (await this.db.all<{ id: string }>(retainedSourceIds, id)).map((source) => source.id);
    const files = await this.db.all<{ id: string }>(
      `SELECT id FROM sources
       WHERE doc_id = $1 AND type = 'file' AND NOT (id = ANY($2::uuid[]))`,
      id,
      retained,
    );
    return files.map((source) => source.id);
  }

  async sourceIds(id: string) {
    const sources = await this.db.all<{ id: string }>('SELECT id FROM sources WHERE doc_id = $1', id);
    return sources.map((source) => source.id);
  }

  async deletionLinks(id: string) {
    return this.db.one<{ approved: boolean; papers: boolean; runs: boolean }>(
      `SELECT
         EXISTS (SELECT 1 FROM revisions WHERE doc_id = $1 AND kind = 'Ready') AS approved,
         EXISTS (SELECT 1 FROM revisions r JOIN grading_submissions p ON p.revision_id = r.id WHERE r.doc_id = $1) AS papers,
         EXISTS (SELECT 1 FROM jobs WHERE doc_id = $1 OR audit->>'adaptedDocumentId' = $1::text) AS runs`,
      id,
    );
  }

  async deleteDocument(id: string) {
    const retained = (await this.db.all<{ id: string }>(retainedSourceIds, id)).map((source) => source.id);
    if (retained.length) {
      await this.db.run(
        'UPDATE sources SET doc_id = NULL WHERE doc_id = $1 AND id = ANY($2::uuid[])',
        id,
        retained,
      );
    }
    await this.db.run('DELETE FROM revisions WHERE doc_id = $1', id);
    await this.db.run('DELETE FROM chunks WHERE source_id IN (SELECT id FROM sources WHERE doc_id = $1)', id);
    await this.db.run('DELETE FROM sources WHERE doc_id = $1', id);
    await this.db.run('DELETE FROM documents WHERE id = $1', id);
  }

  async activity(id: string): Promise<DocumentActivity> {
    if (!uuid.safeParse(id).success) throw new ApplicationError('missing', 'Document was not found.');
    const document = await this.db.one<{ edit: number }>('SELECT edit FROM documents WHERE id = $1', id);
    if (!document) throw new ApplicationError('missing', 'Document was not found.');
    const [submissions, sources, rows] = await Promise.all([
      this.db.all<{ revisionId: string; waiting: number }>(
        `SELECT revision_id AS "revisionId", count(*)::int AS waiting FROM grading_submissions s
         JOIN revisions r ON r.id=s.revision_id WHERE r.doc_id=$1 AND s.state='review' GROUP BY revision_id`,
        id,
      ),
      this.db.all<{ id: string; status: Source['status']; error: string | null; retryable: number; archived: boolean }>(
        'SELECT id, status, error, retryable, archived FROM sources WHERE doc_id = $1 ORDER BY position',
        id,
      ),
      this.db.all<Omit<JobSummary, 'settings'> & Omit<JobSummary['settings'], 'review'> & { review: string | null }>(
        `SELECT id, stage, created, audit->>'model' AS model,
        (audit->>'repairable')::boolean AS repairable, audit->>'error' AS error, audit->>'versionId' AS "versionId", audit->'settings'->>'questionId' AS "questionId",
        audit->>'reviewStep' AS "reviewStep", audit->'settings'->>'review' AS review,
        audit->'settings'->>'adaptation' AS adaptation, audit->'settings'->>'taskEdit' AS "taskEdit",
        audit->'settings'->>'rag' AS rag, (audit->>'preview' IS NOT NULL OR audit->>'adaptationPreview' IS NOT NULL) AS "hasPreview"
        FROM jobs WHERE doc_id = $1 ORDER BY created DESC, position DESC`,
        id,
      ),
    ]);
    return {
      edit: document.edit,
      submissions,
      sources: sources.map((source) => ({
        ...source,
        error: source.error ?? undefined,
        retryable: Boolean(source.retryable),
      })),
      jobs: rows.map(({ rag, questionId, taskEdit, adaptation, review, reviewStep, error, versionId, ...job }) => {
        const summary: JobSummary = {
          ...job,
          reviewStep: reviewStep ?? undefined,
          error: error ?? undefined,
          versionId: versionId ?? undefined,
          settings: {
            rag,
            questionId: questionId ?? undefined,
            taskEdit: taskEdit ?? undefined,
            adaptation: adaptation ?? undefined,
            review: review ? decode(review) : undefined,
          },
        };
        return { ...summary, repairable: canRepairDraft(summary) };
      }),
    };
  }

  async document(id: string, lock = false): Promise<StudioDocument> {
    if (!uuid.safeParse(id).success) throw new ApplicationError('missing', 'Document was not found.');
    const row = await this.db.one<DocumentRow & ContextRow>(
      documentQuery + ' WHERE d.id = $1' + (lock ? ' FOR UPDATE OF d' : ''),
      id,
    );
    if (!row) throw new ApplicationError('missing', 'Document was not found.');
    return {
      id: row.id,
      context: contextView(row),
      updated: row.updated,
      edit: row.edit,
      ready: Boolean(row.ready),
      settings: settingsSchema.parse(decode(row.settings)),
      draft: row.draft ? decode(row.draft) : null,
      sources: (await this.sources.rows(id)).map((source) => ({
        id: source.id,
        name: source.name,
        type: source.type,
        status: source.status,
        preview: source.preview,
        error: source.error ?? undefined,
        retryable: Boolean(source.retryable),
        chunks: source.chunks,
        archived: source.archived,
        materialId: source.material_id ?? undefined,
      })),
    };
  }

  async adaptationJob(id: string, jobId: string): Promise<Job> {
    if (!uuid.safeParse(jobId).success) throw new ApplicationError('missing', 'Generation attempt was not found.');
    const row = await this.db.one<{ audit: string }>(
      'SELECT audit FROM jobs WHERE doc_id = $1 AND id = $2 FOR UPDATE',
      id,
      jobId,
    );
    if (!row) throw new ApplicationError('missing', 'Generation attempt was not found.');
    return decode(row.audit);
  }

  async recordAdaptedDocument(id: string, jobId: string, copyId: string) {
    await this.db.run(
      "UPDATE jobs SET audit = jsonb_set(audit::jsonb, '{adaptedDocumentId}', to_jsonb($1::text))::json WHERE doc_id = $2 AND id = $3",
      copyId,
      id,
      jobId,
    );
  }

  async moveDocument(id: string, context: DocumentContextInput) {
    await this.db.run(
      'UPDATE documents SET class_id = $1, lesson_id = $2, updated = $3, edit = edit + 1 WHERE id = $4',
      context.classId,
      context.lessonId,
      now(),
      id,
    );
  }

  async replaceWorking(id: string, edit: number, draft: Assessment | null, settings: Settings) {
    const { changes } = await this.db.run(
      'UPDATE documents SET draft = $1, settings = $2, updated = $3, edit = edit + 1, ready = 0 WHERE id = $4 AND edit = $5',
      draft ? encode(draft) : null,
      encode(settings),
      now(),
      id,
      edit,
    );
    return changes > 0;
  }

  async markReady(id: string) {
    await this.db.run('UPDATE documents SET ready = 1, updated = $1, edit = edit + 1 WHERE id = $2', now(), id);
  }

  async previewEvidence(id: string) {
    const rows = await this.db.all<{ audit: string }>(
      'SELECT audit FROM jobs WHERE doc_id = $1 ORDER BY created DESC, position DESC',
      id,
    );
    return rows.flatMap((row) => {
      const job = decode<Job>(row.audit);
      return job.preview ? job.evidence : [];
    });
  }

  async snapshots(id: string): Promise<Revision[]> {
    await this.document(id);
    return (await this.db.all<RevisionRow>('SELECT * FROM revisions WHERE doc_id = $1 ORDER BY number DESC', id)).map(
      (row) => this.revision(row),
    );
  }

  async snapshot(id: string, version: string): Promise<Revision> {
    if (!uuid.safeParse(id).success || !uuid.safeParse(version).success)
      throw new ApplicationError('missing', 'Version was not found.');
    const row = await this.db.one<RevisionRow>('SELECT * FROM revisions WHERE doc_id = $1 AND id = $2', id, version);
    if (!row) throw new ApplicationError('missing', 'Version was not found.');
    return this.revision(row);
  }

  async latestSnapshot(id: string) {
    const row = await this.db.one<RevisionRow>('SELECT * FROM revisions WHERE doc_id = $1 ORDER BY number DESC LIMIT 1', id);
    return row && this.revision(row);
  }

  async markSnapshotReady(id: string, version: string) {
    await this.db.run("UPDATE revisions SET kind = 'Ready' WHERE doc_id = $1 AND id = $2", id, version);
  }

  async addSnapshot(id: string, kind: Revision['kind'], draft: Assessment, settings: Settings, jobId?: string, bump: 'major' | 'minor' = 'major') {
    return this.transaction(async () => {
      await this.document(id, true);
      const revision = randomUUID();
      const latest = await this.db.one<Pick<RevisionRow, 'number' | 'version_label'>>(
        'SELECT number, version_label FROM revisions WHERE doc_id = $1 ORDER BY number DESC LIMIT 1', id,
      );
      const [major, minor = 0] = (latest?.version_label ?? String(latest?.number ?? 0)).split('.').map(Number);
      const label = latest && bump === 'minor' ? major + '.' + (minor + 1) : String(major + 1);
      await this.db.run(
        `INSERT INTO revisions (id, doc_id, number, kind, created, draft, settings, job_id, version_label)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        revision,
        id,
        (latest?.number ?? 0) + 1,
        kind,
        now(),
        encode(draft),
        encode(settings),
        jobId ?? null,
        label,
      );
      return this.snapshot(id, revision);
    });
  }

  private revision(row: RevisionRow): Revision {
    return {
      id: row.id,
      number: row.number,
      versionLabel: row.version_label ?? String(row.number),
      name: row.name,
      nameEdit: row.name_edit,
      kind: row.kind,
      created: row.created,
      settings: decode(row.settings),
      draft: decode(row.draft),
      jobId: row.job_id ?? undefined,
    };
  }

  async updateSnapshotName(id: string, version: string, name: string, nameEdit: number) {
    const { changes } = await this.db.run(
      'UPDATE revisions SET name = $1, name_edit = name_edit + 1 WHERE doc_id = $2 AND id = $3 AND name_edit = $4',
      name,
      id,
      version,
      nameEdit,
    );
    return changes > 0;
  }

  async findMatchingSnapshot(id: string, draft: Assessment, settings: Settings) {
    return this.db.one<{ id: string }>(
      `SELECT id FROM revisions WHERE doc_id = $1
      AND draft::jsonb = $2::jsonb AND settings::jsonb = $3::jsonb ORDER BY number DESC LIMIT 1`,
      id,
      encode(draft),
      encode(settings),
    );
  }

  async initializeWorking(id: string, draft: Assessment | null, settings: Settings) {
    await this.db.run(
      'UPDATE documents SET settings = $1, draft = $2 WHERE id = $3',
      encode(settings),
      draft && encode(draft),
      id,
    );
  }

  copyDocumentSource(from: string, sourceId: string, to: string, archived: boolean) {
    return this.sources.copyDocumentSource(from, sourceId, to, archived);
  }

  transaction<T>(work: () => Promise<T>) {
    return this.db.transaction(work);
  }
}
