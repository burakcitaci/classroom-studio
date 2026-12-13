import { Injectable, type OnApplicationShutdown } from '@nestjs/common';
import { context, metrics, ROOT_CONTEXT, SpanKind, SpanStatusCode, trace } from '@opentelemetry/api';
import { detectResources, envDetector, resourceFromAttributes } from '@opentelemetry/resources';
import { NodeSDK } from '@opentelemetry/sdk-node';
import type { RequestHandler } from 'express';
import { createLogger } from './logger';
import { createTracer } from './tracing';

const scope = 'classroom-studio';
const sdkLogger = createLogger(scope + '.telemetry');
const requestLogger = createLogger(scope + '.http', { consoleOutput: false });
const requestTracer = createTracer(scope + '.http');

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
      sdkLogger.warn('Classroom Studio could not initialize OpenTelemetry. Check the OTEL configuration.');
      return false;
    }
  }

  requestMiddleware(): RequestHandler {
    const duration = metrics.getMeter(scope).createHistogram('http.server.request.duration', {
      unit: 's',
      description: 'Duration of completed API requests.',
    });

    return (request, response, next) => {
      if (!request.path.startsWith('/api/')) return next();

      const start = performance.now();
      const method = request.method;
      const span = requestTracer.start(
        method,
        { kind: SpanKind.SERVER, attributes: { 'http.request.method': method } },
        ROOT_CONTEXT,
      );
      const spanContext = trace.setSpan(ROOT_CONTEXT, span);
      const abort = () => {
        response.removeListener('finish', finish);
        span.setStatus({ code: SpanStatusCode.ERROR });
        span.end();
      };
      const finish = () => {
        response.removeListener('close', abort);
        // Express supplies the registered route template after routing. Never use the request URL.
        const route: unknown = request.route?.path;
        const status = response.statusCode;
        const attributes = {
          'http.request.method': method,
          'http.response.status_code': status,
          ...(typeof route === 'string' && route.startsWith('/api/') ? { 'http.route': route } : {}),
        };
        if (attributes['http.route']) span.updateName(method + ' ' + attributes['http.route']);
        span.setAttributes(attributes);
        duration.record((performance.now() - start) / 1000, attributes, spanContext);
        if (status >= 500) {
          span.setStatus({ code: SpanStatusCode.ERROR });
          context.with(spanContext, () => requestLogger.error('API request failed', attributes));
        }
        span.end();
      };
      response.once('finish', finish);
      response.once('close', abort);
      context.with(spanContext, next);
    };
  }

  async onApplicationShutdown() {
    try {
      await this.sdk?.shutdown();
    } catch {
      sdkLogger.warn('Classroom Studio could not flush all OpenTelemetry data before shutdown.');
    }
  }
}
