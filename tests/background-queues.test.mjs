import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtemp, realpath, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setImmediate } from 'node:timers/promises';
import test from 'node:test';
import { DemoGenerator } from '../dist/api/apps/api/src/generation/assessment/demo-generator.js';
import { GenerationService } from '../dist/api/apps/api/src/generation/generation.service.js';
import { BackgroundQueue } from '../dist/api/apps/api/src/persistence/background-queue.js';
import { StudioStore } from '../dist/api/apps/api/src/persistence/studio-store.js';
import { DemoIndex } from '../dist/api/apps/api/src/sources/retrieval.js';
import { SourcesService } from '../dist/api/apps/api/src/sources/sources.service.js';
import { initialSettings } from '../dist/api/libs/contracts/src/index.js';
import { until } from './fixtures.mjs';
import { postgresFixture } from './postgres-fixture.mjs';

async function withStore(run) {
  const database = await postgresFixture();
  let folder;
  let store;
  const services = [];
  try {
    const root = await realpath(tmpdir());
    const directory = await realpath(await mkdtemp(join(root, 'studio-background-')));
    assert.equal(dirname(directory), root);
    folder = directory;
    store = await StudioStore.connect(folder, database.env.DATABASE_URL, database.env.STUDIO_DATABASE_SCHEMA);
    await run(store, services);
  } finally {
    try {
      for (const service of services) service.onModuleDestroy();
      await store?.close();
    } finally {
      await database.close();
      if (folder) await rm(folder, { recursive: true, force: true });
    }
  }
}

async function enqueue(service, store) {
  const settings = initialSettings();
  settings.brief.brief = 'Create a geography quiz about cardinal directions.';
  const doc = await store.create(settings);
  const job = await service.enqueue(doc.id, randomUUID(), doc.edit, settings);
  return { doc, job };
}

async function terminalJob(store, doc, job) {
  return until(async () => {
    const current = await store.job(doc.id, job.id);
    return current.stage === 'succeeded' || current.stage === 'failed' ? current : false;
  });
}

test('a background queue bounds automatic retries and cancels them on shutdown', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  t.mock.method(console, 'error', () => {});
  const processNext = t.mock.fn(async () => {
    throw new Error('Database unavailable');
  });
  const queue = new BackgroundQueue('Test', processNext);
  queue.wake();
  await setImmediate();
  for (const delay of [250, 500, 1000, 2000, 4000]) {
    t.mock.timers.tick(delay);
    await setImmediate();
  }
  assert.equal(processNext.mock.callCount(), 6);
  t.mock.timers.tick(60_000);
  await setImmediate();
  assert.equal(processNext.mock.callCount(), 6);

  queue.wake();
  await setImmediate();
  assert.equal(processNext.mock.callCount(), 7);
  queue.stop();
  queue.wake();
  t.mock.timers.tick(60_000);
  await setImmediate();
  assert.equal(processNext.mock.callCount(), 7);
});

test('work signaled during an empty queue check gets another pass', async (t) => {
  const firstCheck = Promise.withResolvers();
  const processNext = t.mock.fn(async () => false);
  processNext.mock.mockImplementationOnce(() => firstCheck.promise);
  const queue = new BackgroundQueue('Test', processNext);
  queue.wake();
  queue.wake();
  queue.wake();
  assert.equal(processNext.mock.callCount(), 1);
  firstCheck.resolve(false);
  await setImmediate();
  assert.equal(processNext.mock.callCount(), 2);
  queue.stop();
});

test('generation recovers a claim with a lost acknowledgment and preserves a committed draft', async (t) => {
  await withStore(async (store, services) => {
    const generator = new DemoGenerator();
    const generate = t.mock.method(generator, 'generate');
    const service = new GenerationService(store, new DemoIndex(), generator, { demoDelay: 0 });
    services.push(service);
    const run = store.run.bind(store);
    const transaction = store.transaction.bind(store);
    let lostClaim = false;
    let savedDraft = false;
    let failedWriteHandled = false;
    t.mock.method(store, 'run', async (sql, ...args) => {
      const result = await run(sql, ...args);
      if (!lostClaim && sql.startsWith('UPDATE jobs SET started')) {
        lostClaim = true;
        throw new Error('Connection closed before the claim was acknowledged');
      }
      if (sql.startsWith('UPDATE jobs SET stage = $1') && args[0] === 'succeeded') savedDraft = true;
      if (sql.startsWith("UPDATE jobs SET stage = 'failed'")) failedWriteHandled = true;
      return result;
    });
    t.mock.method(store, 'transaction', async (work) => {
      const result = await transaction(work);
      if (savedDraft) {
        savedDraft = false;
        throw new Error('Connection closed before the commit was acknowledged');
      }
      return result;
    });

    const { doc, job } = await enqueue(service, store);
    await until(() => failedWriteHandled);
    assert.equal((await store.job(doc.id, job.id)).stage, 'succeeded');
    assert.equal((await store.snapshots(doc.id)).length, 1);
    assert.equal(generate.mock.callCount(), 1);
  });
});

test('generation records an interruption after a model call without replaying it', async (t) => {
  await withStore(async (store, services) => {
    const generator = new DemoGenerator();
    const generate = t.mock.method(generator, 'generate');
    const service = new GenerationService(store, new DemoIndex(), generator, { demoDelay: 0 });
    services.push(service);
    const run = store.run.bind(store);
    let outage = true;
    t.mock.method(store, 'run', async (sql, ...args) => {
      if (outage && sql.startsWith('UPDATE jobs SET stage = $1') && args[0] === 'validating') {
        throw new Error('Database unavailable after generation');
      }
      if (outage && sql.startsWith("UPDATE jobs SET stage = 'failed'")) {
        outage = false;
        throw new Error('Database unavailable while saving the failure');
      }
      return run(sql, ...args);
    });

    const { doc, job } = await enqueue(service, store);
    const failed = await terminalJob(store, doc, job);
    assert.equal(failed.stage, 'failed');
    assert.match(failed.error, /Generation was interrupted/);
    assert.equal((await store.document(doc.id)).draft, null);
    assert.equal(generate.mock.callCount(), 1);
  });
});

test('source processing retries a database rollback without losing the upload or duplicating passages', async (t) => {
  await withStore(async (store, services) => {
    const service = new SourcesService(store, new DemoIndex());
    services.push(service);
    const run = store.run.bind(store);
    let rolledBack = false;
    t.mock.method(store, 'run', async (sql, ...args) => {
      const result = await run(sql, ...args);
      if (!rolledBack && sql.startsWith('INSERT INTO chunks')) {
        rolledBack = true;
        throw new Error('Database write did not finish');
      }
      return result;
    });

    const doc = await store.create(initialSettings());
    const buffer = Buffer.from('North is a cardinal direction.');
    const source = await service.addFile(doc.id, { originalname: 'notes.txt', size: buffer.length, buffer });
    const ready = await until(async () => {
      const [current] = (await store.document(doc.id)).sources;
      return current.status === 'ready' || current.status === 'error' ? current : false;
    });
    assert.equal(ready.status, 'ready');
    assert.equal(rolledBack, true);
    assert.equal(ready.error, undefined);
    assert.deepEqual((await store.chunks(source.id)).map((chunk) => chunk.text), [buffer.toString()]);
  });
});
