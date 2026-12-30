import type { Brief, Job, ModelRequest } from '../../../../libs/contracts/src/index';
import { generationPromptVersion, PROMPT_VERSION } from './generation-defaults';
import type { GenerationContext, Generator } from './generation-provider';
import { addUsage, reviewDraft } from './generation-review';
import { prepareGenerationSources } from './generation-sources';
import { InvalidAssessmentError } from './assessment/assessment-validation';
import { ProviderError } from '../application-error';
import type { VectorIndex } from '../sources/retrieval';
import type { ModelAssessment } from './assessment/assessment-output-schema';
import type { ReviewResponse } from './generation-review';
import type { GenerationJob, GenerationJobs, JobClaim } from './generation-jobs';
import { simplifyWording } from './assessment/simpler-wording';

export interface CloudReview {
  model(): string | undefined;
  review(model: string, brief: Brief, draft: ModelAssessment): Promise<ReviewResponse>;
}

export interface GenerationObserver {
  run(work: (recordError: () => void) => Promise<void>): Promise<void>;
  outcome(outcome: 'succeeded' | 'failed', duration: number): void;
}

function briefLimits(brief: Brief): Brief {
  const points = Number(
    /\b(?:gesamtpunktzahl|gesamtpunkte|total\s+(?:points|marks))\s*[:=]?\s*(\d+)\b/i.exec(brief.brief)?.[1],
  );
  const minutes = Number(
    /\b(?:zeitansatz|arbeitszeit|dauer|duration|time\s+limit)\s*[:=]?\s*(\d+)\s*(?:minutes?|minuten|min)\b/i.exec(
      brief.brief,
    )?.[1],
  );
  return {
    ...brief,
    totalPoints: brief.totalPoints ?? (points >= 1 && points <= 500 ? points : null),
    duration: brief.duration ?? (minutes >= 1 && minutes <= 480 ? minutes : null),
  };
}

export class GenerationService {
  private recoveredOnStartup = false;
  private claimed?: JobClaim;

  constructor(
    private readonly jobs: GenerationJobs,
    private readonly index: VectorIndex,
    private readonly generator: Generator,
    private readonly observer: GenerationObserver,
    private readonly demoDelay: number,
    private readonly cloudReview?: CloudReview,
  ) {}

  async processNext(): Promise<boolean> {
    if (!this.recoveredOnStartup) {
      for (const job of await this.jobs.active()) await this.recover(job);
      this.recoveredOnStartup = true;
    }
    if (this.claimed) {
      const job = await this.jobs.findActiveClaim(this.claimed);
      if (job) await this.recover(job);
      this.claimed = undefined;
    }

    const job = await this.jobs.nextQueued();
    if (!job) return false;
    const { audit } = job;
    audit.stage = 'retrieving';
    job.started = new Date().toISOString();
    // The update may commit even if the connection drops before we receive its result.
    this.claimed = { id: job.id, started: job.started };
    if (await this.jobs.claim(this.claimed, audit)) {
      await this.observer.run(async (recordError) => {
        try {
          await this.process(job, audit);
        } catch (error) {
          recordError();
          const repairable =
            error instanceof InvalidAssessmentError &&
            !job.input.settings.questionId &&
            !job.input.settings.adaptation;
          await this.fail(
            job,
            audit,
            error instanceof ProviderError || error instanceof InvalidAssessmentError
              ? error.message
              : 'Generation could not be completed. Review the selected sources and retry.',
            repairable,
          );
        }
      });
    }
    this.claimed = undefined;
    return true;
  }

  private async recover(job: GenerationJob) {
    if (job.stage === 'retrieving') {
      await this.jobs.requeue(job);
    } else {
      await this.fail(job, job.audit, 'Generation was interrupted. Start a new attempt to retry.');
    }
  }

  private async process(row: GenerationJob, audit: Job) {
    if (row.input.settings.adaptation) return this.processAdaptation(row, audit);
    const input = row.input;
    const { existing } = input;
    const settings = { ...input.settings, brief: briefLimits(input.settings.brief) };
    if (!settings.brief.subject.trim()) {
      settings.brief.subject = (await this.jobs.classroomSubject(row.documentId))?.trim() ?? '';
    }
    audit.settings = settings;
    const { evidence, examPassages, referenceText } = await prepareGenerationSources(
      this.jobs,
      this.index,
      { documentId: row.documentId, settings, existing, extractExamFacts: Boolean(this.generator.extractFacts) },
      audit,
    );
    if (
      audit.model !== (settings.generationModel ?? this.generator.model) ||
      (settings.generationModel && !this.generator.listModels) ||
      audit.promptVersion !== generationPromptVersion(settings)
    ) {
      throw new ProviderError('Generation settings changed after this request was queued. Start a new attempt.');
    }

    const providerWarnings: string[] = [];
    const recordModelRequest = (request: ModelRequest) => this.recordModelRequest(row.id, audit, request);
    audit.stage = 'generating';
    await this.jobs.write(row.id, audit);
    if (this.demoDelay) await new Promise((resolve) => setTimeout(resolve, this.demoDelay));
    if (this.generator.extractFacts && examPassages.length) {
      const facts = await this.generator.extractFacts(settings, examPassages.slice(0, 16), recordModelRequest);
      audit.usage = facts.usage;
      providerWarnings.push(...(facts.warnings ?? []));
      if (facts.evidence.length) {
        evidence.push(...facts.evidence.slice(0, 40 - evidence.length));
        audit.warnings.push(
          'Past exams supplied source-backed facts and format hints. Original tasks were excluded from drafting.',
        );
      } else {
        const message =
          'No supported facts could be extracted from the past exam. Add teaching notes or use the exam as a format reference.';
        if (!evidence.some((item) => item.use !== 'format')) throw new ProviderError(message);
        audit.warnings.push(message);
      }
      await this.jobs.write(row.id, audit);
    }
    const context: GenerationContext = {
      settings,
      existing,
      referenceText,
      evidence: evidence.filter((item) => item.use !== 'format'),
      format: evidence.filter((item) => item.use === 'format'),
    };
    const response = await this.generator.generate(context, recordModelRequest);
    providerWarnings.push(...(response.warnings ?? []));
    addUsage(audit, response.usage);
    const current = await this.jobs.document(row.documentId);
    const draft = await reviewDraft(
      { audit, context, output: response.output, previous: current.draft, warnings: providerWarnings },
      {
        generator: this.generator,
        reportProgress: () => this.jobs.write(audit.id, audit),
        requestGemini: (model, raw) => {
          if (!this.cloudReview) {
            throw new ProviderError('Gemini review is unavailable.');
          }
          return this.cloudReview.review(model, context.settings.brief, raw);
        },
      },
    );
    delete audit.reviewStep;
    audit.stage = 'validating';
    await this.jobs.write(row.id, audit);
    audit.warnings.push(...draft.warnings);
    draft.warnings = [...new Set(audit.warnings)];
    audit.warnings.push(...new Set(providerWarnings));
    await this.jobs.transaction(async () => {
      if (existing) {
        audit.preview = draft.sections[0].questions[0];
        if (settings.taskEdit) audit.taskBase = existing;
      } else {
        const {
          questionId: _questionId,
          taskEdit: _taskEdit,
          taskFinding: _taskFinding,
          repairFinding: _repairFinding,
          review: _review,
          adaptation: _adaptation,
          ...snapshotSettings
        } = settings;
        const revision = await this.jobs.saveRevision(row, draft, snapshotSettings);
        audit.versionId = revision.id;
        if (!revision.updated) audit.warnings.push('Teacher edits were kept. Open the generated version in History.');
      }
      audit.stage = 'succeeded';
      audit.duration = Date.now() - Date.parse(row.started ?? row.created);
      await this.jobs.write(row.id, audit);
    });
    if (audit.duration !== undefined) this.observer.outcome('succeeded', audit.duration);
  }

  private async fail(row: GenerationJob, audit: Job, error: string, repairable = false) {
    const duration = Date.now() - Date.parse(row.started ?? row.created);
    const failed: Job = { ...audit, stage: 'failed', duration, error, repairable };
    if (await this.jobs.recordFailure(row, failed)) this.observer.outcome('failed', duration);
  }

  private async recordModelRequest(id: string, audit: Job, request: ModelRequest): Promise<void> {
    audit.modelRequests ??= [];
    audit.modelRequests.push(request);
    await this.jobs.write(id, audit);
  }

  private async processAdaptation(row: GenerationJob, audit: Job) {
    const original = row.input.adaptationOriginal;
    if (
      !original ||
      audit.promptVersion !== PROMPT_VERSION ||
      audit.model !== (row.input.settings.generationModel ?? this.generator.model)
    ) {
      throw new ProviderError('Generation settings changed after this request was queued. Start a new attempt.');
    }
    audit.stage = 'generating';
    await this.jobs.write(row.id, audit);
    if (this.demoDelay) await new Promise((resolve) => setTimeout(resolve, this.demoDelay));
    const response = await this.generator.generate({
      settings: { ...row.input.settings, brief: original.settings.brief },
      adaptationOriginal: original.draft,
      evidence: [],
      format: [],
    }, (request) => this.recordModelRequest(row.id, audit, request));
    addUsage(audit, response.usage);
    audit.stage = 'validating';
    await this.jobs.write(row.id, audit);
    const draft = simplifyWording(original.draft, response.output);
    audit.warnings = response.warnings ?? [];
    audit.adaptationPreview = { original: original.draft, draft, settings: original.settings, baseEdit: row.baseEdit };
    audit.stage = 'succeeded';
    audit.duration = Date.now() - Date.parse(row.started ?? row.created);
    await this.jobs.write(row.id, audit);
    this.observer.outcome('succeeded', audit.duration);
  }
}
