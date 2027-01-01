import { z } from 'zod';
import type { ModelRequest } from './index';

export const auditStages = ['queued', 'retrieving', 'generating', 'validating', 'succeeded', 'failed'] as const;
export const auditSorts = ['created', 'title', 'model', 'stage', 'input', 'output', 'duration'] as const;

export const auditSearchSchema = z.strictObject({
  query: z.string().trim().max(240).default(''),
  stage: z.enum(auditStages).optional(),
  activityKind: z.enum(['assessment', 'documentTypeGuidance']).optional(),
  page: z.coerce.number().int().min(1).max(100_000).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(10),
  sort: z.enum(auditSorts).default('created'),
  direction: z.enum(['ascending', 'descending']).default('descending'),
});
export type AuditSearch = z.infer<typeof auditSearchSchema>;
export type AuditStage = (typeof auditStages)[number];

export interface AuditReviewPass {
  role: 'local' | 'gemini';
  model: string;
  status: 'completed' | 'unavailable' | 'noEvidence';
  duration: number;
  usage?: { input?: number; output?: number };
}

export interface AuditRecord {
  id: string;
  documentId?: string;
  activityKind: 'assessment' | 'documentTypeGuidance';
  sourceId?: string;
  sourceName?: string;
  guidance?: string;
  title: string;
  created: string;
  stage: AuditStage;
  error?: string;
  warnings: string[];
  model: string;
  promptVersion: string;
  duration?: number;
  parameters: { temperature: number; seed: number; numPredict: number };
  usage?: { input?: number; output?: number };
  settings: {
    kind: string;
    documentType?: string;
    subject: string;
    grade: string;
    language: string;
    difficulty: string;
    totalPoints: number | null;
    rag: 'Off' | 'Basic' | 'Advanced' | 'Graph';
    topK: number;
    hops: number;
    questionId?: string;
    adaptation?: string;
    review?: { localModel: string; gemini: boolean };
  };
  reviewPasses: AuditReviewPass[];
}

export interface AuditPage {
  items: AuditRecord[];
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
  totals: { runs: number; input: number; output: number; reported: { input: number; output: number } };
}

export interface GuidanceAuditDetail {
  id: string;
  modelRequests: ModelRequest[];
}
