import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { access, mkdtemp, readFile, realpath, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setImmediate } from 'node:timers/promises';
import test from 'node:test';
import { DemoGenerator } from '../dist/api/apps/api/src/generation/assessment/demo-generator.js';
import { GenerationRequests } from '../dist/api/apps/api/src/generation/generation-requests.js';
import { GenerationService } from '../dist/api/apps/api/src/generation/generation.service.js';
import { GenerationWorker } from '../dist/api/apps/api/src/generation/generation-worker.js';
import { PostgresGenerationJobs } from '../dist/api/apps/api/src/generation/postgres-generation-jobs.js';
import { BackgroundQueue } from '../dist/api/apps/api/src/persistence/background-queue.js';
import { StudioStore } from '../dist/api/apps/api/src/persistence/studio-store.js';
import { DemoIndex } from '../dist/api/apps/api/src/sources/retrieval.js';
import { SourcesService } from '../dist/api/apps/api/src/sources/sources.service.js';
import { LocalSourceFiles } from '../dist/api/apps/api/src/sources/local-source-files.js';
import { PostgresSourceStorage } from '../dist/api/apps/api/src/sources/postgres-source-storage.js';
import { SourceProcessor } from '../dist/api/apps/api/src/sources/source-processor.js';
import { SourceWorker } from '../dist/api/apps/api/src/sources/source-worker.js';
import { initialSettings, summarizeJob } from '../dist/api/libs/contracts/src/index.js';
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

function generationWithWorker(store, generator, services) {
  const observer = { run: (work) => work(() => {}), outcome: () => {} };
  const jobs = new PostgresGenerationJobs(store);
  const service = new GenerationRequests(jobs, generator);
  const worker = new GenerationWorker(new GenerationService(jobs, new DemoIndex(), generator, observer, 0), store);
  services.push(worker);
  return { service, worker };
}

async function enqueue({ service, worker }, store) {
  const settings = initialSettings();
  settings.brief.brief = 'Create a geography quiz about cardinal directions.';
  const doc = await store.documents.create(settings);
  const job = await service.enqueue(doc.id, randomUUID(), doc.edit, settings);
  worker.wake();
  return { doc, job };
}

async function terminalJob(store, doc, job) {
  return until(async () => {
    const current = await new PostgresGenerationJobs(store).detail(doc.id, job.id);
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
    const generation = generationWithWorker(store, generator, services);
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

    const { doc, job } = await enqueue(generation, store);
    await until(() => failedWriteHandled);
    assert.equal((await new PostgresGenerationJobs(store).detail(doc.id, job.id)).stage, 'succeeded');
    assert.equal((await store.documents.snapshots(doc.id)).length, 1);
    assert.equal(generate.mock.callCount(), 1);
  });
});

test('generation records an interruption after a model call without replaying it', async (t) => {
  await withStore(async (store, services) => {
    const generator = new DemoGenerator();
    const generate = t.mock.method(generator, 'generate');
    const generation = generationWithWorker(store, generator, services);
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

    const { doc, job } = await enqueue(generation, store);
    const failed = await terminalJob(store, doc, job);
    assert.equal(failed.stage, 'failed');
    assert.match(failed.error, /Generation was interrupted/);
    assert.equal((await store.documents.document(doc.id)).draft, null);
    assert.equal(generate.mock.callCount(), 1);
  });
});

test('assessment validation failures are marked repairable in generation history', async (t) => {
  await withStore(async (store, services) => {
    const generator = new DemoGenerator();
    const generate = generator.generate.bind(generator);
    t.mock.method(generator, 'generate', async (context) => {
      const response = await generate(context);
      response.output.sections[0].questions[0].answer = '';
      return response;
    });
    const generation = generationWithWorker(store, generator, services);
    const settings = initialSettings();
    settings.brief.brief = 'Create a geography quiz about cardinal directions.';
    settings.brief.totalPoints = 60;
    const doc = await store.documents.create(settings);
    const job = await generation.service.enqueue(doc.id, randomUUID(), doc.edit, settings);
    generation.worker.wake();

    const failed = await terminalJob(store, doc, job);
    assert.equal(failed.stage, 'failed');
    assert.match(failed.error, /answer and scoring guidance/);
    assert.equal(failed.repairable, true);
    assert.equal(summarizeJob(failed).repairable, true);
    const activity = await store.documents.activity(doc.id);
    assert.equal(activity.jobs.find(row => row.id === job.id).repairable, true);
  });
});

test('source processing retries a database rollback without losing the upload or duplicating passages', async (t) => {
  await withStore(async (store, services) => {
    const repository = new PostgresSourceStorage(store);
    const files = new LocalSourceFiles((id) => store.file(id));
    const service = new SourcesService(repository, files, new DemoIndex());
    const worker = new SourceWorker(new SourceProcessor(repository, files, new DemoIndex()), store);
    services.push(worker);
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

    const doc = await store.documents.create(initialSettings());
    const buffer = Buffer.from('North is a cardinal direction.');
    const source = await service.addFile(doc.id, { name: 'notes.txt', size: buffer.length, content: buffer });
    worker.wake();
    const ready = await until(async () => {
      const [current] = (await store.documents.document(doc.id)).sources;
      return current.status === 'ready' || current.status === 'error' ? current : false;
    });
    assert.equal(ready.status, 'ready');
    assert.equal(rolledBack, true);
    assert.equal(ready.error, undefined);
    assert.deepEqual((await store.sources.chunks(source.id)).map((chunk) => chunk.text), [buffer.toString()]);
  });
});

test('uploads preserve the original after a lost commit acknowledgment and clean up after rollback', async (t) => {
  await withStore(async (store) => {
    const repository = new PostgresSourceStorage(store);
    const files = new LocalSourceFiles((id) => store.file(id));
    const service = new SourcesService(repository, files, new DemoIndex());
    const doc = await store.documents.create(initialSettings());
    const buffer = Buffer.from('North is a cardinal direction.');
    const upload = { name: 'notes.txt', size: buffer.length, content: buffer };
    const transaction = t.mock.method(repository, 'transaction');
    transaction.mock.mockImplementationOnce(async (work) => {
      await store.transaction(work);
      throw new Error('Connection closed before the upload commit was acknowledged');
    });
    const saved = await service.addFile(doc.id, upload);
    assert.deepEqual(await readFile(store.file(saved.id)), buffer);

    transaction.mock.mockImplementationOnce((work) => store.transaction(async () => {
      await work();
      throw new Error('Upload rolled back');
    }));
    const write = t.mock.method(files, 'write');
    await assert.rejects(service.addFile(doc.id, upload), /Upload rolled back/);
    const [rolledBack] = write.mock.calls[0].arguments;
    await assert.rejects(access(store.file(rolledBack)), { code: 'ENOENT' });
    assert.deepEqual((await store.documents.document(doc.id)).sources.map((source) => source.id), [saved.id]);
  });
});
