import type {
  Assessment,
  Generation,
  Job,
  Question,
  Settings,
  StudioDocument,
} from '../../../../libs/contracts/src/index';
import type { GenerationSourceReader } from './generation-sources';

export interface GenerationInput {
  settings: Generation;
  existing?: Question;
  adaptationOriginal?: { draft: Assessment; settings: Settings };
}

export interface GenerationJob {
  id: string;
  documentId: string;
  input: GenerationInput;
  baseEdit: number;
  created: string;
  started: string | null;
  stage: Job['stage'];
  audit: Job;
}

export interface JobClaim {
  id: string;
  started: string;
}

export interface GenerationJobs extends GenerationSourceReader {
  transaction<T>(work: () => Promise<T>): Promise<T>;
  document(id: string, lock?: boolean): Promise<StudioDocument>;
  classroomSubject(id: string): Promise<string | undefined>;
  list(id: string): Promise<Job[]>;
  detail(id: string, jobId: string): Promise<Job>;
  discardPreview(id: string, jobId: string): Promise<boolean>;
  findRequest(id: string, key: string): Promise<GenerationJob | undefined>;
  insert(id: string, key: string, edit: number, input: GenerationInput, audit: Job): Promise<void>;
  active(): Promise<GenerationJob[]>;
  findActiveClaim(claim: JobClaim): Promise<GenerationJob | undefined>;
  nextQueued(): Promise<GenerationJob | undefined>;
  claim(claim: JobClaim, audit: Job): Promise<boolean>;
  requeue(job: GenerationJob): Promise<void>;
  recordFailure(job: GenerationJob, audit: Job): Promise<boolean>;
  write(id: string, audit: Job): Promise<void>;
  saveRevision(job: GenerationJob, draft: Assessment, settings: Settings): Promise<{ id: string; updated: boolean }>;
}
