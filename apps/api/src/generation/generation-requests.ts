import { randomUUID } from 'node:crypto';
import type { Generation, Job } from '../../../../libs/contracts/src/index';
import { ApplicationError } from '../application-error';
import { selectSources } from '../sources/source-selection';
import { generationParameters, generationPromptVersion } from './generation-defaults';
import type { GenerationJobs } from './generation-jobs';
import type { Generator } from './generation-provider';
import type { CloudReview } from './generation.service';

export class GenerationRequests {
  constructor(
    private readonly jobs: Pick<
      GenerationJobs,
      'list' | 'detail' | 'discardPreview' | 'transaction' | 'document' | 'findRequest' | 'insert'
    >,
    private readonly generator: Pick<Generator, 'model' | 'listModels' | 'reviewSources' | 'revise'>,
    private readonly cloudReview?: Pick<CloudReview, 'model'>,
  ) {}

  list(id: string) {
    return this.jobs.list(id);
  }

  detail(id: string, jobId: string) {
    return this.jobs.detail(id, jobId);
  }

  async discardPreview(id: string, jobId: string) {
    if (!(await this.jobs.discardPreview(id, jobId)))
      throw new ApplicationError('missing', 'Question proposal was not found or was already removed.');
  }

  async enqueue(id: string, key: string, edit: number, settings: Generation) {
    return this.jobs.transaction(async () => {
      const doc = await this.jobs.document(id, true);
      const previous = await this.jobs.findRequest(id, key);
      if (previous) {
        if (JSON.stringify(previous.input.settings) !== JSON.stringify(settings)) {
          throw new ApplicationError('conflict', 'This request key already belongs to different generation settings.');
        }
        return previous.audit;
      }
      if (doc.edit !== edit)
        throw new ApplicationError('conflict', 'The draft changed. Reload the document before generating.');
      if (
        settings.adaptation &&
        (!doc.draft?.sections.some((section) => section.questions.length) ||
          doc.settings.brief.documentType?.audience === 'teacher')
      ) {
        throw new ApplicationError('invalid', 'Simpler wording requires a student draft with questions.');
      }
      const existing = settings.questionId
        ? doc.draft?.sections.flatMap((section) => section.questions).find((item) => item.id === settings.questionId)
        : undefined;
      if (settings.questionId && !existing)
        throw new ApplicationError('invalid', 'That question is no longer in this draft.');
      const selected = settings.adaptation ? [] : selectSources(doc.sources, settings.sources);
      if (settings.generationModel && !this.generator.listModels) {
        throw new ApplicationError('invalid', 'Enable Ollama mode before selecting a model.');
      }
      if (settings.review) {
        if (!this.generator.reviewSources || !this.generator.revise)
          throw new ApplicationError('invalid', 'Draft review requires Ollama.');
        if (settings.review.localModel === (settings.generationModel ?? this.generator.model)) {
          throw new ApplicationError('invalid', 'Choose a different Ollama model for source review.');
        }
        if (settings.review.gemini && !this.cloudReview?.model()) {
          throw new ApplicationError('invalid', 'Gemini review is not configured.');
        }
      }
      const audit: Job = {
        id: randomUUID(),
        stage: 'queued',
        created: new Date().toISOString(),
        model: settings.generationModel ?? this.generator.model,
        promptVersion: generationPromptVersion(settings),
        parameters: generationParameters(settings),
        settings,
        sources: selected.map(({ id, name, type }) => ({ id, name, type })),
        evidence: [],
        warnings: [],
        review: settings.review
          ? { passes: [], geminiModel: settings.review.gemini ? this.cloudReview?.model() : undefined }
          : undefined,
      };
      const adaptationOriginal =
        settings.adaptation && doc.draft ? { draft: doc.draft, settings: doc.settings } : undefined;
      await this.jobs.insert(id, key, edit, { settings, existing, adaptationOriginal }, audit);
      return audit;
    });
  }
}
