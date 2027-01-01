import type { AuditPage, AuditRecord, AuditSearch, GuidanceAuditDetail } from '../../../../libs/contracts/src/index';
import type { StudioStore } from '../persistence/studio-store';
import { decode } from '../persistence/studio-store';
import type { AuditRecords } from './audit.service';

interface AuditRow extends Omit<AuditRecord, 'documentId' | 'sourceId' | 'sourceName' | 'guidance' | 'error' | 'usage'> {
  document_id: string | null;
  source_id: string | null;
  source_name: string | null;
  guidance: string | null;
  error: string | null;
  usage: AuditRecord['usage'] | null;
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
const orderBy = {
  created: 'r.created', title: 'lower(r.title)', model: 'lower(r.model)', stage: 'r.stage',
  input: "NULLIF(r.usage->>'input', '')::numeric",
  output: "NULLIF(r.usage->>'output', '')::numeric", duration: 'r.duration',
} as const;

export class PostgresAuditRecords implements AuditRecords {
  constructor(private readonly store: StudioStore) {}

  async guidanceDetail(id: string): Promise<GuidanceAuditDetail | undefined> {
    const row = await this.store.one<{ id: string; modelRequests: GuidanceAuditDetail['modelRequests'] }>(
      'SELECT id, model_requests AS "modelRequests" FROM document_type_guidance_runs WHERE id = $1', id,
    );
    return row && { id: row.id, modelRequests: row.modelRequests };
  }

  async removeUnlinked(id: string) {
    return this.store.transaction(async () => {
      const guidance = await this.store.run(
        `DELETE FROM document_type_guidance_runs WHERE id = $1 AND stage IN ('succeeded', 'failed')`, id,
      );
      if (guidance.changes) return true;
      // Serialize against generation completion and the conversion of a proposal into a document.
      const owner = await this.store.one(
        'SELECT d.id FROM documents d JOIN jobs j ON j.doc_id = d.id WHERE j.id = $1 FOR UPDATE OF d', id,
      );
      if (!owner) return false;
      const result = await this.store.run(
        `DELETE FROM jobs j WHERE j.id = $1 AND j.stage IN ('succeeded', 'failed')
           AND j.audit->>'versionId' IS NULL
           AND j.audit->>'adaptedDocumentId' IS NULL
           AND j.audit->>'preview' IS NULL
           AND j.audit->>'adaptationPreview' IS NULL
           AND NOT EXISTS (SELECT 1 FROM revisions r WHERE r.job_id = j.id)`, id,
      );
      return result.changes === 1;
    });
  }

  async list(search: AuditSearch): Promise<AuditPage> {
    const direction = search.direction === 'ascending' ? 'ASC' : 'DESC';
    const order = orderBy[search.sort];
    // Both activity kinds and totals use one statement snapshot while runs change stages.
    const result = await this.store.one<AuditResult>(
      `WITH runs AS (
        SELECT j.id, j.doc_id AS document_id, 'assessment'::text AS "activityKind",
          NULL::uuid AS source_id, NULL::text AS source_name, NULL::text AS guidance,
          ${title} AS title, j.created, j.position, j.stage,
          j.audit->>'error' AS error, COALESCE(j.audit->'warnings', '[]'::json) AS warnings,
          j.audit->>'model' AS model, j.audit->>'promptVersion' AS "promptVersion",
          NULLIF(j.audit->>'duration', '')::double precision AS duration,
          j.audit->'parameters' AS parameters, j.audit->'usage' AS usage,
          json_build_object(
            'kind', COALESCE(${brief}->>'kind', ${currentBrief}->>'kind'),
            'documentType', ${brief}->'documentType'->>'title',
            'subject', COALESCE(${brief}->>'subject', ''),
            'grade', COALESCE(${brief}->>'grade', ''),
            'language', COALESCE(${brief}->>'language', 'en'),
            'difficulty', COALESCE(${brief}->>'difficulty', 'Mixed'),
            'totalPoints', (${brief}->>'totalPoints')::integer,
            'rag', j.audit->'settings'->>'rag',
            'topK', (j.audit->'settings'->>'topK')::integer,
            'hops', (j.audit->'settings'->>'hops')::integer,
            'questionId', j.audit->'settings'->>'questionId',
            'adaptation', j.audit->'settings'->>'adaptation',
            'review', CASE WHEN j.audit->'settings'->'review'->>'localModel' IS NULL THEN NULL
              ELSE json_build_object('localModel', j.audit->'settings'->'review'->>'localModel',
                'gemini', COALESCE((j.audit->'settings'->'review'->>'gemini')::boolean, false)) END
          ) AS settings,
          COALESCE((SELECT json_agg(json_strip_nulls(json_build_object(
            'role', pass->>'role', 'model', pass->>'model', 'status', pass->>'status',
            'duration', pass->'duration', 'usage', pass->'usage'
          ))) FROM json_array_elements(COALESCE(j.audit->'review'->'passes', '[]'::json)) AS pass), '[]'::json) AS "reviewPasses"
        FROM jobs j JOIN documents d ON d.id = j.doc_id
        UNION ALL
        SELECT g.id, NULL::uuid, 'documentTypeGuidance'::text, g.source_id, g.source_name, g.guidance,
          g.title, g.created, 0::bigint, g.stage, g.error, '[]'::json, g.model,
          'document-type-guidance-v1'::text, g.duration, g.parameters, g.usage,
          json_build_object('kind', 'documentTypeGuidance', 'documentType', g.title,
            'subject', '', 'grade', '', 'language', 'en', 'difficulty', 'Mixed',
            'totalPoints', NULL, 'rag', 'Off', 'topK', 0, 'hops', 0), '[]'::json
        FROM document_type_guidance_runs g
      ), filtered AS (
        SELECT * FROM runs WHERE ($1 = '' OR strpos(lower(concat_ws(' ', title, model, source_name)), lower($1)) > 0)
          AND ($2::text IS NULL OR stage = $2)
          AND ($5::text IS NULL OR "activityKind" = $5)
      )
      SELECT totals.*, COALESCE((SELECT json_agg(page_rows) FROM (
        SELECT r.id, r.document_id, r."activityKind", r.source_id, r.source_name, r.guidance,
          r.title, r.created, r.stage, r.error, r.warnings, r.model, r."promptVersion",
          r.duration, r.parameters, r.usage, r.settings, r."reviewPasses"
        FROM filtered r
        ORDER BY ${order} ${direction} NULLS LAST, r.created DESC, r.position DESC, r.id ASC
        LIMIT $3 OFFSET $4
      ) AS page_rows), '[]'::json) AS items
      FROM (SELECT COUNT(*)::integer AS runs,
        COALESCE(SUM(NULLIF(usage->>'input', '')::numeric), 0)::text AS input,
        COALESCE(SUM(NULLIF(usage->>'output', '')::numeric), 0)::text AS output,
        COUNT(NULLIF(usage->>'input', '')::numeric)::integer AS input_reported,
        COUNT(NULLIF(usage->>'output', '')::numeric)::integer AS output_reported
        FROM filtered) AS totals`,
      search.query, search.stage ?? null, search.pageSize, (search.page - 1) * search.pageSize,
      search.activityKind ?? null,
    );
    const rows = result ? decode<AuditRow[]>(result.items) : [];
    const runs = result?.runs ?? 0;
    return {
      items: rows.map((row) => ({
        id: row.id, activityKind: row.activityKind,
        ...(row.document_id ? { documentId: row.document_id } : {}),
        ...(row.source_id ? { sourceId: row.source_id } : {}),
        ...(row.source_name ? { sourceName: row.source_name } : {}),
        ...(row.guidance ? { guidance: row.guidance } : {}),
        title: row.title, created: new Date(row.created).toISOString(), stage: row.stage,
        error: row.error ?? undefined, warnings: row.warnings, model: row.model,
        promptVersion: row.promptVersion, duration: row.duration ?? undefined,
        parameters: row.parameters, usage: row.usage ?? undefined,
        settings: row.settings, reviewPasses: row.reviewPasses,
      })),
      page: search.page, pageSize: search.pageSize, total: runs,
      hasMore: search.page * search.pageSize < runs,
      totals: { runs, input: Number(result?.input ?? 0), output: Number(result?.output ?? 0),
        reported: { input: result?.input_reported ?? 0, output: result?.output_reported ?? 0 } },
    };
  }
}
