import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  type OnApplicationBootstrap,
  type OnModuleDestroy,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { ROOT_CONTEXT, SpanStatusCode } from '@opentelemetry/api';
import type { Brief, Generation, Job, Question } from '../../../../libs/contracts/src/index';
import { generationParameters, PROMPT_VERSION } from './generation-defaults';
import type { GenerationContext, Generator } from './generation-provider';
import { addUsage, reviewDraft } from './generation-review';
import { prepareGenerationSources } from './generation-sources';
import { ProviderError } from '../providers/provider-request';
import type { VectorIndex } from '../sources/retrieval';
import { BackgroundQueue } from '../persistence/background-queue';
import { decode, encode, now, StudioStore, type JobRow } from '../persistence/studio-store';
import { StudioConfig } from '../config/studio-config';
import { GENERATOR, VECTOR_INDEX } from '../providers/providers.module';
import { reviewWithGemini } from '../providers/gemini-client';
import { generationTracer, recordGenerationOutcome } from './generation-telemetry';

interface Input {
  settings: Generation;
  existing?: Question;
}

const activeStages = "('retrieving', 'generating', 'validating')";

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

@Injectable()
export class GenerationService implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly queue = new BackgroundQueue('Generation', () => this.processNext());
  private recoveredOnStartup = false;
  private claimed?: { id: string; started: string };
  constructor(
    private readonly store: StudioStore,
    @Inject(VECTOR_INDEX) private readonly index: VectorIndex,
    @Inject(GENERATOR) private readonly generator: Generator,
    private readonly config: StudioConfig,
  ) {}

  onApplicationBootstrap() {
    this.queue.wake();
  }

  onModuleDestroy() {
    this.queue.stop();
  }

  async list(id: string) {
    await this.store.document(id);
    return (await this.store.jobRows(id)).map((row) => decode<Job>(row.audit));
  }

  detail(id: string, jobId: string) {
    return this.store.job(id, jobId);
  }

  async enqueue(id: string, key: string, edit: number, settings: Generation) {
    const job = await this.store.transaction(async () => {
      const doc = await this.store.document(id, true);
      const previous = await this.store.one<JobRow>(
        'SELECT * FROM jobs WHERE doc_id = $1 AND request_key = $2',
        id,
        key,
      );
      if (previous) {
        if (encode(decode<Input>(previous.input).settings) !== encode(settings)) {
          throw new ConflictException('This request key already belongs to different generation settings.');
        }
        return decode<Job>(previous.audit);
      }
      if (doc.edit !== edit) throw new ConflictException('The draft changed. Reload the document before generating.');
      const existing = settings.questionId
        ? doc.draft?.sections.flatMap((section) => section.questions).find((item) => item.id === settings.questionId)
        : undefined;
      if (settings.questionId && !existing) throw new BadRequestException('That question is no longer in this draft.');
      const selected = await this.store.selectedSources(id, settings);
      if (settings.generationModel && !this.generator.listModels) {
        throw new BadRequestException('Enable Ollama mode before selecting a model.');
      }
      if (settings.review) {
        if (!this.generator.reviewSources || !this.generator.revise)
          throw new BadRequestException('Draft review requires Ollama.');
        if (settings.review.localModel === (settings.generationModel ?? this.generator.model)) {
          throw new BadRequestException('Choose a different Ollama model for source review.');
        }
        if (settings.review.gemini && (!this.config.geminiKey || !this.config.geminiModel)) {
          throw new BadRequestException('Gemini review is not configured.');
        }
      }
      const audit: Job = {
        id: randomUUID(),
        stage: 'queued',
        created: now(),
        model: settings.generationModel ?? this.generator.model,
        promptVersion: PROMPT_VERSION,
        parameters: generationParameters(settings),
        settings,
        sources: selected.map(({ id, name, type }) => ({ id, name, type })),
        evidence: [],
        warnings: [],
        review: settings.review
          ? { passes: [], geminiModel: settings.review.gemini ? this.config.geminiModel : undefined }
          : undefined,
      };
      await this.store.run(
        'INSERT INTO jobs (id, doc_id, request_key, input, base_edit, created, stage, audit) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
        audit.id,
        id,
        key,
        encode({ settings, existing }),
        edit,
        audit.created,
        audit.stage,
        encode(audit),
      );
      return audit;
    });
    this.queue.wake();
    return job;
  }

  private async processNext(): Promise<boolean> {
    if (!this.recoveredOnStartup) {
      for (const row of await this.store.all<JobRow>(`SELECT * FROM jobs WHERE stage IN ${activeStages}`)) {
        await this.recover(row);
      }
      this.recoveredOnStartup = true;
    }
    if (this.claimed) {
      const { id, started } = this.claimed;
      const row = await this.store.one<JobRow>(
        `SELECT * FROM jobs WHERE id = $1 AND started = $2 AND stage IN ${activeStages}`,
        id,
        started,
      );
      if (row) await this.recover(row);
      this.claimed = undefined;
    }

    const row = await this.store.one<JobRow>(
      "SELECT * FROM jobs WHERE stage = 'queued' ORDER BY created, position LIMIT 1",
    );
    if (!row) return false;
    const audit = decode<Job>(row.audit);
    audit.stage = 'retrieving';
    row.started = now();
    // The update may commit even if the connection drops before we receive its result.
    this.claimed = { id: row.id, started: row.started };
    const { changes } = await this.store.run(
      "UPDATE jobs SET started = $1, stage = 'retrieving', audit = $2 WHERE id = $3 AND stage = 'queued'",
      row.started,
      encode(audit),
      row.id,
    );
    if (changes) {
      await generationTracer.run(
        'studio.generation.process',
        async (span) => {
          try {
            await this.process(row, audit);
          } catch (error) {
            span.setStatus({ code: SpanStatusCode.ERROR });
            await this.fail(
              row,
              audit,
              error instanceof ProviderError
                ? error.message
                : 'Generation could not be completed. Review the selected sources and retry.',
            );
          }
        },
        {},
        ROOT_CONTEXT,
      );
    }
    this.claimed = undefined;
    return true;
  }

  private async recover(row: JobRow) {
    const audit = decode<Job>(row.audit);
    if (row.stage === 'retrieving') {
      await this.store.run(
        "UPDATE jobs SET stage = 'queued', audit = $1 WHERE id = $2 AND stage = 'retrieving' AND started IS NOT DISTINCT FROM $3::timestamptz",
        encode({ ...audit, stage: 'queued' }),
        row.id,
        row.started,
      );
    } else {
      await this.fail(row, audit, 'Generation was interrupted. Start a new attempt to retry.');
    }
  }

  private async process(row: JobRow, audit: Job) {
    const input = decode<Input>(row.input);
    const { existing } = input;
    const settings = { ...input.settings, brief: briefLimits(input.settings.brief) };
    if (!settings.brief.subject.trim()) {
      const classroom = await this.store.one<{ subject: string }>(
        'SELECT c.subject FROM documents d JOIN classrooms c ON c.id = d.class_id WHERE d.id = $1',
        row.doc_id,
      );
      settings.brief.subject = classroom?.subject.trim() ?? '';
    }
    audit.settings = settings;
    const { evidence, examPassages, referenceText } = await prepareGenerationSources(
      this.store,
      this.index,
      { documentId: row.doc_id, settings, existing, extractExamFacts: Boolean(this.generator.extractFacts) },
      audit,
    );
    if (
      audit.model !== (settings.generationModel ?? this.generator.model) ||
      (settings.generationModel && !this.generator.listModels) ||
      audit.promptVersion !== PROMPT_VERSION
    ) {
      throw new ProviderError('Generation settings changed after this request was queued. Start a new attempt.');
    }

    const providerWarnings: string[] = [];
    audit.stage = 'generating';
    await this.write(row.id, audit);
    if (this.config.demoDelay) await new Promise((resolve) => setTimeout(resolve, this.config.demoDelay));
    if (this.generator.extractFacts && examPassages.length) {
      const facts = await this.generator.extractFacts(settings, examPassages.slice(0, 16));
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
      await this.write(row.id, audit);
    }
    const context: GenerationContext = {
      settings,
      existing,
      referenceText,
      evidence: evidence.filter((item) => item.use !== 'format'),
      format: evidence.filter((item) => item.use === 'format'),
    };
    const response = await this.generator.generate(context);
    providerWarnings.push(...(response.warnings ?? []));
    addUsage(audit, response.usage);
    const current = await this.store.document(row.doc_id);
    const draft = await reviewDraft(
      { audit, context, output: response.output, previous: current.draft, warnings: providerWarnings },
      {
        generator: this.generator,
        reportProgress: () => this.write(audit.id, audit),
        requestGemini: (model, raw) => {
          if (!this.config.geminiKey || this.config.geminiModel !== model) {
            throw new ProviderError('Gemini review is unavailable.');
          }
          return reviewWithGemini(this.config.geminiKey, model, context.settings.brief, raw);
        },
      },
    );
    delete audit.reviewStep;
    audit.stage = 'validating';
    await this.write(row.id, audit);
    audit.warnings.push(...draft.warnings);
    draft.warnings = [...new Set(audit.warnings)];
    audit.warnings.push(...new Set(providerWarnings));
    await this.store.transaction(async () => {
      if (existing) {
        audit.preview = draft.sections[0].questions[0];
      } else {
        const { questionId: _questionId, review: _review, ...snapshotSettings } = settings;
        const version = await this.store.addSnapshot(row.doc_id, 'AI', draft, snapshotSettings, audit.id);
        audit.versionId = version.id;
        const changed = await this.store.run(
          'UPDATE documents SET draft = $1, settings = $2, updated = $3, edit = edit + 1, ready = 0 WHERE id = $4 AND edit = $5',
          encode(draft),
          encode(snapshotSettings),
          now(),
          row.doc_id,
          row.base_edit,
        );
        if (!changed.changes) audit.warnings.push('Teacher edits were kept. Open the generated version in History.');
      }
      audit.stage = 'succeeded';
      audit.duration = Date.now() - Date.parse(row.started ?? row.created);
      await this.write(row.id, audit);
    });
    if (audit.duration !== undefined) recordGenerationOutcome('succeeded', audit.duration);
  }

  private async fail(row: JobRow, audit: Job, error: string) {
    const duration = Date.now() - Date.parse(row.started ?? row.created);
    const failed: Job = {
      ...audit,
      stage: 'failed',
      duration,
      error,
    };
    const { changes } = await this.store.run(
      `UPDATE jobs SET stage = 'failed', audit = $1 WHERE id = $2 AND started IS NOT DISTINCT FROM $3::timestamptz AND stage IN ${activeStages}`,
      encode(failed),
      row.id,
      row.started,
    );
    if (changes) recordGenerationOutcome('failed', duration);
  }

  private async write(id: string, audit: Job) {
    await this.store.run('UPDATE jobs SET stage = $1, audit = $2 WHERE id = $3', audit.stage, encode(audit), id);
  }
}
