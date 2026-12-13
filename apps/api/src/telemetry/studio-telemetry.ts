import { Injectable, type OnApplicationShutdown } from '@nestjs/common';
import { metrics, ROOT_CONTEXT, SpanKind, SpanStatusCode, trace } from '@opentelemetry/api';
import { logs, SeverityNumber } from '@opentelemetry/api-logs';
import { detectResources, envDetector, resourceFromAttributes } from '@opentelemetry/resources';
import { NodeSDK } from '@opentelemetry/sdk-node';
import type { RequestHandler } from 'express';

const scope = 'classroom-studio';

@Injectable()
export class StudioTelemetry implements OnApplicationShutdown {
  private sdk?: NodeSDK;

  start(): boolean {
    const disabled = process.env['OTEL_SDK_DISABLED']?.trim().toLowerCase() === 'true';
    if (disabled || !process.env['OTEL_EXPORTER_OTLP_ENDPOINT']?.trim()) {
      return false;
    }

    try {
      this.sdk = new NodeSDK({
        autoDetectResources: false,
        resource: resourceFromAttributes({ 'deployment.environment.name': 'local' }).merge(
          detectResources({ detectors: [envDetector] }),
        ),
        serviceName: process.env['OTEL_SERVICE_NAME']?.trim() || scope,
      });
      this.sdk.start();
      return true;
    } catch {
      console.warn('Classroom Studio could not initialize OpenTelemetry. Check the OTEL configuration.');
      return false;
    }
  }

  requestMiddleware(): RequestHandler {
    const tracer = trace.getTracer(scope);
    const logger = logs.getLogger(scope);
    const duration = metrics.getMeter(scope).createHistogram('http.server.request.duration', {
      unit: 's',
      description: 'Duration of completed API requests.',
    });

    return (request, response, next) => {
      const start = Date.now();
      response.once('finish', () => {
        // Express supplies the registered route template after routing. Never use the request URL.
        const route: unknown = request.route?.path;
        if (typeof route !== 'string' || !route.startsWith('/api/')) return;

        const status = response.statusCode;
        const end = Date.now();
        const attributes = {
          'http.request.method': request.method,
          'http.route': route,
          'http.response.status_code': status,
        };
        const span = tracer.startSpan(
          request.method + ' ' + route,
          { kind: SpanKind.SERVER, startTime: start, attributes },
          ROOT_CONTEXT,
        );
        const spanContext = trace.setSpan(ROOT_CONTEXT, span);
        duration.record((end - start) / 1000, attributes, spanContext);
        if (status >= 500) {
          span.setStatus({ code: SpanStatusCode.ERROR });
          logger.emit({
            body: 'API request failed',
            severityNumber: SeverityNumber.ERROR,
            severityText: 'ERROR',
            attributes,
            context: spanContext,
          });
        }
        span.end(end);
      });
      next();
    };
  }

  recordStartup() {
    logs.getLogger(scope).emit({
      body: 'Classroom Studio API started',
      severityNumber: SeverityNumber.INFO,
      severityText: 'INFO',
    });
  }

  async onApplicationShutdown() {
    try {
      await this.sdk?.shutdown();
    } catch {
      console.warn('Classroom Studio could not flush all OpenTelemetry data before shutdown.');
    }
  }
}

export function recordGenerationOutcome(outcome: 'succeeded' | 'failed', durationMillis: number) {
  const attributes = { 'studio.generation.outcome': outcome };
  metrics.getMeter(scope)
    .createHistogram('studio.generation.duration', { unit: 's' })
    .record(Math.max(0, durationMillis) / 1000, attributes);
  logs.getLogger(scope).emit({
    body: outcome === 'succeeded' ? 'Assessment generation succeeded' : 'Assessment generation failed',
    severityNumber: outcome === 'succeeded' ? SeverityNumber.INFO : SeverityNumber.WARN,
    severityText: outcome === 'succeeded' ? 'INFO' : 'WARN',
    attributes,
  });
}
