import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import test from 'node:test';
import { trace } from '@opentelemetry/api';
import express from 'express';
import { generationTracer, recordGenerationOutcome } from '../dist/api/apps/api/src/generation/generation-telemetry.js';
import { createLogger } from '../dist/api/apps/api/src/telemetry/logger.js';
import { createTracer } from '../dist/api/apps/api/src/telemetry/tracing.js';
import { StudioTelemetry } from '../dist/api/apps/api/src/telemetry/studio-telemetry.js';
import { until } from './fixtures.mjs';

test('exports Classroom Studio traces, metrics, and logs with OTLP headers and safe attributes', async (t) => {
  const received = [];
  const collector = createServer(async (request, response) => {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const bytes = Buffer.concat(chunks);
    received.push({
      path: request.url,
      key: request.headers['x-api-key'],
      type: request.headers['content-type'],
      body: bytes.toString('utf8'),
      bytes,
    });
    response.writeHead(200, { 'Content-Type': 'application/x-protobuf' }).end();
  }).listen(0, '127.0.0.1');
  const settings = {
    OTEL_EXPORTER_OTLP_PROTOCOL: 'http/protobuf',
    OTEL_EXPORTER_OTLP_HEADERS: 'x-api-key=fixture-key',
    OTEL_SERVICE_NAME: 'classroom-studio-test',
    OTEL_RESOURCE_ATTRIBUTES: 'deployment.environment.name=test',
    OTEL_SDK_DISABLED: 'false',
    OTEL_TRACES_EXPORTER: 'otlp',
    OTEL_METRICS_EXPORTER: 'otlp',
    OTEL_LOGS_EXPORTER: 'otlp',
    OTEL_BSP_SCHEDULE_DELAY: '200',
    OTEL_BLRP_SCHEDULE_DELAY: '200',
    OTEL_METRIC_EXPORT_INTERVAL: '200',
  };
  const previous = Object.fromEntries(
    [...Object.keys(settings), 'OTEL_EXPORTER_OTLP_ENDPOINT'].map((name) => [name, process.env[name]]),
  );
  const telemetry = new StudioTelemetry();
  let server;
  t.after(async () => {
    try {
      await telemetry.onApplicationShutdown();
    } finally {
      server?.close();
      collector.close();
      for (const [name, value] of Object.entries(previous)) {
        if (value === undefined) delete process.env[name];
        else process.env[name] = value;
      }
    }
  });
  await once(collector, 'listening');
  delete process.env.OTEL_EXPORTER_OTLP_ENDPOINT;
  assert.equal(new StudioTelemetry().start(), false);
  const localConsole = t.mock.method(console, 'info', () => {});
  createLogger('fixture').info('Local diagnostic');
  assert.deepEqual(localConsole.mock.calls[0].arguments, ['Local diagnostic']);
  localConsole.mock.restore();
  Object.assign(process.env, settings, {
    OTEL_EXPORTER_OTLP_ENDPOINT: 'http://127.0.0.1:' + collector.address().port + '/api/ingest',
  });

  assert.equal(telemetry.start(), true);

  const app = express();
  const logger = createLogger('fixture', { consoleOutput: false });
  const tracer = createTracer('fixture');
  let requestTraceId;
  let requestSpanId;
  let nestedSpanId;
  app.use(telemetry.requestMiddleware());
  app.post('/api/documents/:id', async (_request, response) => {
    const requestContext = trace.getActiveSpan()?.spanContext();
    requestTraceId = requestContext?.traceId;
    requestSpanId = requestContext?.spanId;
    await tracer.run('fixture.nested', async (span) => {
      await Promise.resolve();
      nestedSpanId = span.spanContext().spanId;
      assert.equal(trace.getActiveSpan()?.spanContext().traceId, requestTraceId);
      logger.info('Nested operation completed', { 'fixture.outcome': 'ok' });
    });
    response.sendStatus(503);
  });
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/documents/private-id?search=private-query', {
    method: 'POST',
    headers: { 'x-fixture': 'private-header' },
    body: 'private-body',
  });
  assert.equal(response.status, 503);
  await response.text();
  await generationTracer.run('studio.generation.process', () => recordGenerationOutcome('succeeded', 500));
  const failure = new Error('private-error');
  await assert.rejects(
    tracer.run('fixture.failed', () => {
      throw failure;
    }),
    (error) => error === failure,
  );

  const bodyFor = (signal) => received.filter((item) => item.path.endsWith('/' + signal)).map((item) => item.body).join('\n');
  await until(() =>
    bodyFor('traces').includes('POST /api/documents/:id') &&
    bodyFor('metrics').includes('studio.generation.duration') &&
    bodyFor('logs').includes('Assessment generation succeeded'),
  );
  for (const signal of ['traces', 'metrics', 'logs']) {
    const exports = received.filter((item) => item.path === '/api/ingest/v1/' + signal);
    assert.ok(exports.length, signal);
    for (const { body, key, type } of exports) {
      assert.equal(key, 'fixture-key');
      assert.equal(type, 'application/x-protobuf');
      assert.match(body, /classroom-studio-test/);
      assert.match(body, /deployment.environment.name/);
      assert.doesNotMatch(body, /private-(id|query|header|body|error)|fixture-key/);
    }
  }
  assert.match(bodyFor('traces'), /POST \/api\/documents\/:id/);
  assert.match(bodyFor('metrics'), /http.server.request.duration/);
  assert.match(bodyFor('metrics'), /studio.generation.duration/);
  assert.match(bodyFor('logs'), /API request failed/);
  assert.match(bodyFor('logs'), /Assessment generation succeeded/);
  assert.ok(requestTraceId && requestSpanId && nestedSpanId);
  const includesCorrelatedLog = (message, spanId) => received.some(({ path, body, bytes }) =>
    path.endsWith('/logs') && body.includes(message) &&
    bytes.includes(Buffer.from(requestTraceId, 'hex')) && bytes.includes(Buffer.from(spanId, 'hex')),
  );
  assert.ok(includesCorrelatedLog('Nested operation completed', nestedSpanId));
  assert.ok(includesCorrelatedLog('API request failed', requestSpanId));
});
