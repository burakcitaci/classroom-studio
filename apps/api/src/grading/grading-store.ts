import type { NewPaper, Revision, PaperReview, PaperSummary } from '../../../../libs/contracts/src';
export interface Scope {
  doc: string;
  version: string;
}
export interface RecordData extends PaperSummary, Pick<NewPaper, 'extractedText' | 'answers'> {
  review: PaperReview;
  runKey: string | null;
  base: number | null;
  claim: string | null;
  digest: string;
}
export interface GradingStore {
  transaction<T>(work: () => Promise<T>): Promise<T>;
  revision(scope: Scope, lock?: boolean): Promise<Revision>;
  profile(scope: Scope): Promise<NewPaper['scale'] | undefined>;
  create(scope: Scope, key: string, digest: string, input: NewPaper, review: PaperReview): Promise<string>;
  list(scope: Scope): Promise<PaperSummary[]>;
  read(scope: Scope, id: string, lock?: boolean): Promise<RecordData>;
  save(row: RecordData): Promise<boolean>;
  remove(scope: Scope, id: string): Promise<void>;
  claim(): Promise<(Scope & { id: string; claim: string }) | undefined>;
  recover(): Promise<void>;
}
