import type { Brief } from './brief';
import type { DocumentTypeSnapshot } from './document-types';

export interface DocumentContext {
  classId: string;
  classTitle: string;
  lessonId: string | null;
  lessonTitle: string | null;
}

export interface DocumentSummary {
  id: string;
  title: string;
  kind: Brief['kind'];
  documentType?: DocumentTypeSnapshot;
  subject: string;
  grade: string;
  language: Brief['language'];
  status: 'Ready' | 'Draft' | 'Planning';
  updated: string;
  context: DocumentContext | null;
}

export interface DocumentPage {
  items: DocumentSummary[];
  hasMore: boolean;
  total?: number;
}

export interface DocumentSearch {
  query: string;
  type?: string;
  status?: string;
  classId?: string;
  page: number;
  pageSize?: number;
  sort?: 'title' | 'type' | 'status' | 'updated';
  direction?: 'ascending' | 'descending';
}
