import { reviewOutputSchema, type Assessment, type Job, type ReviewPass } from '../../../../libs/contracts/src/index';
import { modelAssessmentSchema, type ModelAssessment } from './assessment/assessment-output-schema';
import { validateAssessment } from './assessment/assessment-validation';
import type { GenerationContext, Generator } from './generation-provider';

export type ReviewResponse = { output: unknown; usage?: Job['usage'] };

interface DraftReview {
  audit: Pick<Job, 'review' | 'reviewStep' | 'usage'>;
  context: GenerationContext;
  output: unknown;
  previous: Assessment | null;
  warnings: string[];
}

interface ReviewDependencies {
  generator: Pick<Generator, 'listModels' | 'reviewSources' | 'revise'>;
  requestGemini: (model: string, draft: ModelAssessment) => Promise<ReviewResponse>;
  reportProgress: () => Promise<void>;
}

export async function reviewDraft(
  { audit, context, output, previous, warnings }: DraftReview,
  { generator, requestGemini, reportProgress }: ReviewDependencies,
) {
  const baseline = validateAssessment(output, context, previous);
  const options = context.settings.review;
  const review = audit.review;
  if (!options || !review) return baseline;

  const raw = modelAssessmentSchema.parse(output);
  const questionCount = raw.sections.reduce((sum, section) => sum + section.questions.length, 0);
  if (context.evidence.length) {
    audit.reviewStep = 'checkingSources';
    await reportProgress();
    review.passes.push(
      await reviewPass('local', options.localModel, questionCount, async () => {
        const models = await generator.listModels?.();
        if (!models?.includes(options.localModel) || !generator.reviewSources) {
          throw new Error('The source reviewer is unavailable.');
        }
        return generator.reviewSources(options.localModel, context, raw);
      }),
    );
  } else {
    review.passes.push({ role: 'local', model: options.localModel, status: 'noEvidence', findings: [], duration: 0 });
  }
  if (options.gemini && review.geminiModel) {
    const model = review.geminiModel;
    audit.reviewStep = 'askingGemini';
    await reportProgress();
    review.passes.push(await reviewPass('gemini', model, questionCount, () => requestGemini(model, raw)));
  }
  for (const pass of review.passes) addUsage(audit, pass.usage);
  const findings = review.passes.flatMap((pass) => pass.findings);
  if (!findings.length) return baseline;

  audit.reviewStep = 'revising';
  await reportProgress();
  review.revision = 'keptOriginal';
  if (!generator.revise) return baseline;
  try {
    const revised = await generator.revise(context, raw, findings);
    addUsage(audit, revised.usage);
    warnings.push(...(revised.warnings ?? []));
    const candidate = modelAssessmentSchema.parse(revised.output);
    const draft = validateAssessment(candidate, context, previous);
    if (JSON.stringify(candidate) === JSON.stringify(raw)) return baseline;
    review.revision = 'applied';
    return draft;
  } catch {
    return baseline;
  }
}

async function reviewPass(
  role: ReviewPass['role'],
  model: string,
  questionCount: number,
  run: () => Promise<ReviewResponse>,
): Promise<ReviewPass> {
  const started = Date.now();
  try {
    const { output, usage } = await run();
    const { findings } = reviewOutputSchema.parse(output);
    if (findings.some((item) => item.question > questionCount)) {
      throw new Error('Review referred to an unknown question.');
    }
    return { role, model, status: 'completed', findings, duration: Date.now() - started, usage };
  } catch {
    return { role, model, status: 'unavailable', findings: [], duration: Date.now() - started };
  }
}

export function addUsage(audit: Pick<Job, 'usage'>, usage: Job['usage']) {
  if (!usage) return;
  for (const part of ['input', 'output'] as const) {
    const count = usage[part];
    if (count !== undefined) {
      audit.usage ??= {};
      audit.usage[part] = (audit.usage[part] ?? 0) + count;
    }
  }
}
