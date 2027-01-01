import { randomInt, randomUUID } from 'node:crypto';
import {
  documentTypeGuidanceResponseSchema,
  uuid,
  type Curriculum,
  type CurriculumCitation,
  type DocumentType,
  type DocumentTypeInput,
  type ModelRequest,
} from '../../../../libs/contracts/src/index';
import { ApplicationError } from '../application-error';
import { suggestCurriculum, type CurriculumChunk } from './curriculum-suggestions';
import { plainGuidance, type DocumentTypeGuidanceModel } from './document-type-guidance';

export type DocumentTypeUpdate = DocumentTypeInput & { edit: number; archived: boolean };

export interface DocumentTypeRepository {
  list(): Promise<DocumentType[]>;
  find(id: string): Promise<DocumentType | undefined>;
  insert(id: string, input: DocumentTypeInput): Promise<'created' | 'duplicate'>;
  update(id: string, input: DocumentTypeUpdate): Promise<'updated' | 'duplicate' | 'stale'>;
  sourceChunks(sourceId: string): Promise<(CurriculumChunk & { sourceName: string })[]>;
  startGuidanceRun(input: { id: string; sourceId: string; sourceName: string; title: string; model: string;
    parameters: { temperature: number; seed: number; numPredict: number } }): Promise<void>;
  addGuidanceRequest(id: string, request: ModelRequest): Promise<void>;
  finishGuidanceRun(id: string, outcome: { stage: 'succeeded' | 'failed'; duration: number;
    usage?: { input?: number; output?: number }; guidance?: string; error?: string }): Promise<void>;
  selectedChunks(ids: string[]): Promise<CurriculumChunk[]>;
  ownedCitations(ids: string[]): Promise<{ id: string; sourceId: string }[]>;
}

export class DocumentTypesService {
  constructor(
    private readonly types: DocumentTypeRepository,
    private readonly guidance: DocumentTypeGuidanceModel,
  ) {}

  list() {
    return this.types.list();
  }

  private async get(id: string) {
    const type = uuid.safeParse(id).success ? await this.types.find(id) : undefined;
    if (!type) throw new ApplicationError('missing', 'Document type was not found.');
    return type;
  }

  async currentSnapshot(id: string) {
    const type = await this.get(id);
    if (type.archived) throw new ApplicationError('invalid', 'Choose an active document type.');
    const { edit, title, guidance, audience, curriculum } = type;
    return { id, edit, title, guidance, audience, curriculum };
  }

  async create(input: DocumentTypeInput) {
    await this.validateCitations(input.curriculum);
    const id = randomUUID();
    if ((await this.types.insert(id, input)) === 'duplicate') {
      throw new ApplicationError('conflict', 'A document type with this name already exists.');
    }
    return this.get(id);
  }

  async update(id: string, input: DocumentTypeUpdate) {
    await this.get(id);
    await this.validateCitations(input.curriculum);
    const result = await this.types.update(id, input);
    if (result === 'duplicate') {
      throw new ApplicationError('conflict', 'A document type with this name already exists.');
    }
    if (result === 'stale') {
      throw new ApplicationError('conflict', 'This document type changed. Reload it before saving.');
    }
    return this.get(id);
  }

  sourceChunks(sourceId: string) {
    if (!uuid.safeParse(sourceId).success) throw new ApplicationError('missing', 'Source was not found.');
    return this.types.sourceChunks(sourceId);
  }

  async suggest(chunkIds: string[]) {
    const chunks = await this.types.selectedChunks(chunkIds);
    if (chunks.length !== chunkIds.length)
      throw new ApplicationError('invalid', 'Choose ready chunks from your own knowledge base.');
    return suggestCurriculum(chunks);
  }

  async suggestGuidance(
    sourceId: string, title: string, currentGuidance = '', signal?: AbortSignal, model?: string,
  ) {
    const chunks = await this.sourceChunks(sourceId);
    if (!chunks.length) throw new ApplicationError('invalid', 'Choose a ready source with readable content.');
    const id = randomUUID();
    const seed = randomInt(1, 2_147_483_647);
    const started = performance.now();
    const usage: { input?: number; output?: number } = {};
    await this.types.startGuidanceRun({ id, sourceId, sourceName: chunks[0].sourceName, title,
      model: model ?? this.guidance.defaultModel, parameters: { temperature: 0.5, seed, numPredict: 1200 } });
    let response: { guidance: string };
    try {
      const parsed = documentTypeGuidanceResponseSchema.safeParse({
        guidance: plainGuidance(await this.guidance.generate(
          title, chunks.map(({ ordinal, text }) => ({ ordinal: ordinal + 1, text })),
          currentGuidance, signal, model, seed,
          (reported) => {
            if (reported.input !== undefined) usage.input = (usage.input ?? 0) + reported.input;
            if (reported.output !== undefined) usage.output = (usage.output ?? 0) + reported.output;
          },
          (request) => this.types.addGuidanceRequest(id, request),
        )),
      });
      if (!parsed.success)
        throw new ApplicationError('unavailable', 'The model returned invalid reusable guidance. Try again.');
      signal?.throwIfAborted();
      response = parsed.data;
    } catch (error) {
      await this.types.finishGuidanceRun(id, { stage: 'failed', duration: performance.now() - started,
        usage: Object.keys(usage).length ? usage : undefined,
        error: signal?.aborted ? 'Canceled.' : 'Guidance generation failed.' });
      throw error;
    }
    await this.types.finishGuidanceRun(id, { stage: 'succeeded', duration: performance.now() - started,
      usage: Object.keys(usage).length ? usage : undefined, guidance: response.guidance });
    return response;
  }

  private async validateCitations(curriculum?: Curriculum) {
    if (!curriculum) return;
    const citations: CurriculumCitation[] = [
      ...curriculum.urlCitations, ...curriculum.requirementsCitations,
      ...Object.values(curriculum.areas).flatMap((area) => area.citations),
    ];
    if (!citations.length) return;
    const byId = new Map((await this.types.ownedCitations([...new Set(citations.map((item) => item.chunkId))]))
      .map((item) => [item.id, item.sourceId]));
    if (citations.some(({ chunkId, sourceId }) => byId.get(chunkId) !== sourceId))
      throw new ApplicationError('invalid', 'Curriculum citations must reference your own source chunks.');
  }
}
