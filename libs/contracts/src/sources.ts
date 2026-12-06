export const sourceLimit = 16;
export const roles = ['format', 'content', 'both'] as const;
export const roleLabels = { format: 'Match this format', content: 'Use this content', both: 'Both' } as const;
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
