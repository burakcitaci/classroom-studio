import type { AuditPage, AuditRecord, AuditSearch } from '../../../../libs/contracts/src/index';
import type { StudioStore } from '../persistence/studio-store';
import { decode } from '../persistence/studio-store';
import type { AuditRecords } from './audit.service';

interface AuditRow
  extends Omit<
    AuditRecord,
    'documentId' | 'title' | 'settings' | 'parameters' | 'usage' | 'reviewPasses' | 'error' | 'warnings'
  > {
  document_id: string;
  title: string;
  parameters: AuditRecord['parameters'];
  usage: AuditRecord['usage'] | null;
  kind: string;
  document_type: string | null;
  error: string | null;
  warnings: string[];
  subject: string;
  grade: string;
  language: string;
  difficulty: string;
  total_points: number | null;
  rag: AuditRecord['settings']['rag'];
  top_k: number;
  hops: number;
  question_id: string | null;
  adaptation: string | null;
  review_local_model: string | null;
  review_gemini: boolean | null;
  review_passes: AuditRecord['reviewPasses'];
}

interface AuditResult {
  items: string;
  runs: number;
  input: string;
  output: string;
  input_reported: number;
  output_reported: number;
}

const currentBrief = "d.settings->'brief'";
const brief = "j.audit->'settings'->'brief'";
const kind = `COALESCE(${currentBrief}->'documentType'->>'title', ${currentBrief}->>'kind', 'document')`;
const title = `COALESCE(d.draft->>'title',
  CASE WHEN NULLIF(${currentBrief}->>'topics', '') IS NOT NULL THEN (${currentBrief}->>'topics') || ' · ' || ${kind} END,
  NULLIF(${currentBrief}->>'subject', ''), 'Untitled ' || lower(${kind}))`;
const conditions = `($1 = '' OR strpos(lower(concat_ws(' ', ${title}, j.audit->>'model')), lower($1)) > 0)
  AND ($2::text IS NULL OR j.stage = $2)`;
const input = "NULLIF(j.audit->'usage'->>'input', '')::numeric";
const output = "NULLIF(j.audit->'usage'->>'output', '')::numeric";
const orderBy = {
  created: 'j.created',
  title: `lower(${title})`,
  model: "lower(j.audit->>'model')",
  stage: 'j.stage',
  input,
  output,
  duration: "NULLIF(j.audit->>'duration', '')::numeric",
} as const;

export class PostgresAuditRecords implements AuditRecords {
  constructor(private readonly store: StudioStore) {}

  async removeUnlinked(id: string) {
    return this.store.transaction(async () => {
      // Serialize against generation completion and the conversion of a proposal into a document.
      const owner = await this.store.one(
        'SELECT d.id FROM documents d JOIN jobs j ON j.doc_id = d.id WHERE j.id = $1 FOR UPDATE OF d',
        id,
      );
      if (!owner) return false;
      const result = await this.store.run(
        `DELETE FROM jobs j WHERE j.id = $1 AND j.stage IN ('succeeded', 'failed')
           AND j.audit->>'versionId' IS NULL
           AND j.audit->>'adaptedDocumentId' IS NULL
           AND j.audit->>'preview' IS NULL
           AND j.audit->>'adaptationPreview' IS NULL
           AND NOT EXISTS (SELECT 1 FROM revisions r WHERE r.job_id = j.id)`,
        id,
      );
      return result.changes === 1;
    });
  }

  async list(search: AuditSearch): Promise<AuditPage> {
    const direction = search.direction === 'ascending' ? 'ASC' : 'DESC';
    const order = orderBy[search.sort];
    // Both result sets use one statement snapshot while jobs are changing stages.
    const result = await this.store.one<AuditResult>(
      `SELECT totals.*, COALESCE((
        SELECT json_agg(page_rows) FROM (
          SELECT j.id, j.doc_id AS document_id, ${title} AS title, j.created, j.stage,
          j.audit->>'error' AS error, COALESCE(j.audit->'warnings', '[]'::json) AS warnings,
          j.audit->>'model' AS model, j.audit->>'promptVersion' AS "promptVersion",
          NULLIF(j.audit->>'duration', '')::double precision AS duration,
          j.audit->'parameters' AS parameters, j.audit->'usage' AS usage,
          COALESCE(${brief}->>'kind', ${currentBrief}->>'kind') AS kind,
          ${brief}->'documentType'->>'title' AS document_type,
          COALESCE(${brief}->>'subject', '') AS subject, COALESCE(${brief}->>'grade', '') AS grade,
          COALESCE(${brief}->>'language', 'en') AS language,
          COALESCE(${brief}->>'difficulty', 'Mixed') AS difficulty,
          (${brief}->>'totalPoints')::integer AS total_points,
          j.audit->'settings'->>'rag' AS rag,
          (j.audit->'settings'->>'topK')::integer AS top_k,
          (j.audit->'settings'->>'hops')::integer AS hops,
          j.audit->'settings'->>'questionId' AS question_id,
          j.audit->'settings'->>'adaptation' AS adaptation,
          j.audit->'settings'->'review'->>'localModel' AS review_local_model,
          (j.audit->'settings'->'review'->>'gemini')::boolean AS review_gemini,
          COALESCE((
            SELECT json_agg(json_strip_nulls(json_build_object(
              'role', pass->>'role',
              'model', pass->>'model',
              'status', pass->>'status',
              'duration', pass->'duration',
              'usage', pass->'usage'
            )))
            FROM json_array_elements(COALESCE(j.audit->'review'->'passes', '[]'::json)) AS pass
          ), '[]'::json) AS review_passes
        FROM jobs j JOIN documents d ON d.id = j.doc_id
        WHERE ${conditions}
        ORDER BY ${order} ${direction} NULLS LAST, j.created DESC, j.position DESC, j.id ASC
        LIMIT $3 OFFSET $4
        ) AS page_rows
      ), '[]'::json) AS items
      FROM (SELECT COUNT(*)::integer AS runs,
          COALESCE(SUM(${input}), 0)::text AS input,
          COALESCE(SUM(${output}), 0)::text AS output,
          COUNT(${input})::integer AS input_reported,
          COUNT(${output})::integer AS output_reported
        FROM jobs j JOIN documents d ON d.id = j.doc_id
        WHERE ${conditions}) AS totals`,
      search.query,
      search.stage ?? null,
      search.pageSize,
      (search.page - 1) * search.pageSize,
    );
    const rows = result ? decode<AuditRow[]>(result.items) : [];
    const runs = result?.runs ?? 0;

    return {
      items: rows.map((row) => ({
        id: row.id,
        documentId: row.document_id,
        title: row.title,
        created: new Date(row.created).toISOString(),
        stage: row.stage,
        error: row.error ?? undefined,
        warnings: row.warnings,
        model: row.model,
        promptVersion: row.promptVersion,
        duration: row.duration ?? undefined,
        parameters: row.parameters,
        usage: row.usage ?? undefined,
        settings: {
          kind: row.kind,
          documentType: row.document_type ?? undefined,
          subject: row.subject,
          grade: row.grade,
          language: row.language,
          difficulty: row.difficulty,
          totalPoints: row.total_points,
          rag: row.rag,
          topK: row.top_k,
          hops: row.hops,
          questionId: row.question_id ?? undefined,
          adaptation: row.adaptation ?? undefined,
          ...(row.review_local_model
            ? { review: { localModel: row.review_local_model, gemini: row.review_gemini ?? false } }
            : {}),
        },
        reviewPasses: row.review_passes,
      })),
      page: search.page,
      pageSize: search.pageSize,
      total: runs,
      hasMore: search.page * search.pageSize < runs,
      totals: {
        runs,
        input: Number(result?.input ?? 0),
        output: Number(result?.output ?? 0),
        reported: { input: result?.input_reported ?? 0, output: result?.output_reported ?? 0 },
      },
    };
  }
}
