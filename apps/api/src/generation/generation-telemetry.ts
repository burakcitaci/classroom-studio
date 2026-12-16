import { metrics, ROOT_CONTEXT, SpanStatusCode } from '@opentelemetry/api';
import { createLogger } from '../telemetry/logger';
import { createTracer } from '../telemetry/tracing';
import type { GenerationObserver } from './generation.service';

const logger = createLogger('classroom-studio.generation', { consoleOutput: false });
const generationTracer = createTracer('classroom-studio.generation');

function recordGenerationOutcome(outcome: 'succeeded' | 'failed', durationMillis: number) {
  const attributes = { 'studio.generation.outcome': outcome };
  metrics.getMeter('classroom-studio')
    .createHistogram('studio.generation.duration', { unit: 's' })
    .record(Math.max(0, durationMillis) / 1000, attributes);
  if (outcome === 'succeeded') logger.info('Assessment generation succeeded', attributes);
  else logger.warn('Assessment generation failed', attributes);
}

export const generationObserver: GenerationObserver = {
  run: (work) =>
    generationTracer.run(
      'studio.generation.process',
      (span) => work(() => span.setStatus({ code: SpanStatusCode.ERROR })),
      {},
      ROOT_CONTEXT,
    ),
  outcome: recordGenerationOutcome,
};
