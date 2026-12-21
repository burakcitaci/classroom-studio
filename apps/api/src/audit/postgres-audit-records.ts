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
  parameters: string;
  usage: string | null;
  kind: string;
  document_type: string | null;
  error: string | null;
  warnings: string;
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
  review_passes: string;
}

interface AuditTotals {
  runs: number;
  input: string;
  output: string;
}

const brief = "d.settings->'brief'";
const kind = `COALESCE(${brief}->'documentType'->>'title', ${brief}->>'kind', 'document')`;
const title = `COALESCE(d.draft->>'title',
  CASE WHEN NULLIF(${brief}->>'topics', '') IS NOT NULL THEN (${brief}->>'topics') || ' · ' || ${kind} END,
  NULLIF(${brief}->>'subject', ''), NULLIF(left(${brief}->>'brief', 75), ''), 'Untitled ' || lower(${kind}))`;
const conditions = `($1 = '' OR strpos(lower(concat_ws(' ', ${title}, j.audit->>'model')), lower($1)) > 0)
  AND ($2::text IS NULL OR j.stage = $2)`;
const orderBy = {
  created: 'j.created',
  title: `lower(${title})`,
  model: "lower(j.audit->>'model')",
  stage: 'j.stage',
  input: "COALESCE((j.audit->'usage'->>'input')::numeric, 0)",
  output: "COALESCE((j.audit->'usage'->>'output')::numeric, 0)",
  duration: "COALESCE((j.audit->>'duration')::numeric, 0)",
} as const;

export class PostgresAuditRecords implements AuditRecords {
  constructor(private readonly store: StudioStore) {}

  async list(search: AuditSearch): Promise<AuditPage> {
    const direction = search.direction === 'ascending' ? 'ASC' : 'DESC';
    const order = orderBy[search.sort];
    const [rows, totals] = await Promise.all([
      this.store.all<AuditRow>(
        `SELECT j.id, j.doc_id AS document_id, ${title} AS title, j.created, j.stage,
          j.audit->>'error' AS error, COALESCE(j.audit->'warnings', '[]'::json) AS warnings,
          j.audit->>'model' AS model, j.audit->>'promptVersion' AS "promptVersion",
          NULLIF(j.audit->>'duration', '')::double precision AS duration,
          j.audit->'parameters' AS parameters, j.audit->'usage' AS usage,
          ${brief}->>'kind' AS kind, ${brief}->'documentType'->>'title' AS document_type,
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
        ORDER BY ${order} ${direction}, j.created DESC, j.position DESC, j.id ASC
        LIMIT $3 OFFSET $4`,
        search.query,
        search.stage ?? null,
        search.pageSize + 1,
        (search.page - 1) * search.pageSize,
      ),
      this.store.one<AuditTotals>(
        `SELECT COUNT(*)::integer AS runs,
          COALESCE(SUM(NULLIF(j.audit->'usage'->>'input', '')::numeric), 0)::text AS input,
          COALESCE(SUM(NULLIF(j.audit->'usage'->>'output', '')::numeric), 0)::text AS output
        FROM jobs j JOIN documents d ON d.id = j.doc_id
        WHERE ${conditions}`,
        search.query,
        search.stage ?? null,
      ),
    ]);

    return {
      items: rows.slice(0, search.pageSize).map((row) => ({
        id: row.id,
        documentId: row.document_id,
        title: row.title,
        created: row.created,
        stage: row.stage,
        error: row.error ?? undefined,
        warnings: decode<string[]>(row.warnings),
        model: row.model,
        promptVersion: row.promptVersion,
        duration: row.duration ?? undefined,
        parameters: decode<AuditRecord['parameters']>(row.parameters),
        usage: row.usage && row.usage !== 'null' ? decode<NonNullable<AuditRecord['usage']>>(row.usage) : undefined,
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
        reviewPasses: decode<AuditRecord['reviewPasses']>(row.review_passes),
      })),
      page: search.page,
      pageSize: search.pageSize,
      total: totals?.runs ?? 0,
      hasMore: rows.length > search.pageSize,
      totals: { runs: totals?.runs ?? 0, input: Number(totals?.input ?? 0), output: Number(totals?.output ?? 0) },
    };
  }
}
