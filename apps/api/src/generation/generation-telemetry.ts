import { metrics } from '@opentelemetry/api';
import { createLogger } from '../telemetry/logger';
import { createTracer } from '../telemetry/tracing';

const logger = createLogger('classroom-studio.generation', { consoleOutput: false });
export const generationTracer = createTracer('classroom-studio.generation');

export function recordGenerationOutcome(outcome: 'succeeded' | 'failed', durationMillis: number) {
  const attributes = { 'studio.generation.outcome': outcome };
  metrics.getMeter('classroom-studio')
    .createHistogram('studio.generation.duration', { unit: 's' })
    .record(Math.max(0, durationMillis) / 1000, attributes);
  if (outcome === 'succeeded') logger.info('Assessment generation succeeded', attributes);
  else logger.warn('Assessment generation failed', attributes);
}
