export const sourceLimit = 16;
export const roles = ['format', 'content', 'both', 'stimulus', 'answerKey', 'teacherReference'] as const;
export const roleLabels = {
  format: 'Match this format',
  content: 'Use this content',
  both: 'Both',
  stimulus: 'Student stimulus',
  answerKey: 'Answer key and scoring',
  teacherReference: 'Teacher reference only',
} as const;
export type SourceRole = (typeof roles)[number];
export type SourceStatus = 'extracting' | 'indexing' | 'ready' | 'error';

export interface Source {
  id: string;
  name: string;
  type: 'file' | 'note';
  status: SourceStatus;
  preview: string;
  chunks: number;
  error?: string;
  retryable: boolean;
  archived?: boolean;
  materialId?: string;
}

export interface ClassMaterial {
  id: string;
  name: string;
  type: Source['type'];
}
