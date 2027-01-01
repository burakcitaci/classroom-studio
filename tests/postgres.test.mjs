import test from 'node:test';
import assert from 'node:assert/strict';
import { access, mkdir, mkdtemp, readFile, realpath, rm, rmdir, unlink, writeFile } from 'node:fs/promises';
import { execFile as runFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { DocumentChanges } from '../dist/api/apps/api/src/documents/document-changes.js';
import { DocumentsService } from '../dist/api/apps/api/src/documents/documents.service.js';
import { StudioStore } from '../dist/api/apps/api/src/persistence/studio-store.js';
import { PostgresGenerationJobs } from '../dist/api/apps/api/src/generation/postgres-generation-jobs.js';
import { PostgresAuditRecords } from '../dist/api/apps/api/src/audit/postgres-audit-records.js';
import { PostgresDocumentTypes } from '../dist/api/apps/api/src/document-types/postgres-document-types.js';
import { PostgresGradingStore } from '../dist/api/apps/api/src/grading/postgres-grading-store.js';
import { SourcesService } from '../dist/api/apps/api/src/sources/sources.service.js';
import { LocalSourceFiles } from '../dist/api/apps/api/src/sources/local-source-files.js';
import { PostgresSourceStorage } from '../dist/api/apps/api/src/sources/postgres-source-storage.js';
import { DemoIndex } from '../dist/api/apps/api/src/sources/retrieval.js';
import { initialSettings } from '../dist/api/libs/contracts/src/index.js';
import { dropTestSchema, postgresFixture } from './postgres-fixture.mjs';

test('migration adds guidance results to databases that applied the earlier audit table', async () => {
  const database = await postgresFixture();
  const folder = await mkdtemp(join(tmpdir(), 'studio-guidance-migration-'));
  let store;
  try {
    store = await StudioStore.connect(folder, database.env.DATABASE_URL, database.env.STUDIO_DATABASE_SCHEMA);
    await store.run('ALTER TABLE document_type_guidance_runs DROP COLUMN guidance');
    await store.run("DELETE FROM migrations WHERE name = '017-document-type-guidance-result.sql'");
    await store.close();
    store = await StudioStore.connect(folder, database.env.DATABASE_URL, database.env.STUDIO_DATABASE_SCHEMA);
    const activity = await new PostgresAuditRecords(store).list({
      query: '', page: 1, pageSize: 10, sort: 'created', direction: 'descending',
    });
    assert.equal(activity.total, 0);
    assert.deepEqual(await store.all("SELECT name FROM migrations WHERE name = '017-document-type-guidance-result.sql'"),
      [{ name: '017-document-type-guidance-result.sql' }]);
  } finally {
    await store?.close();
    await database.close();
    await rm(folder, { recursive: true, force: true });
  }
});

test('document type guidance audit stores model requests outside the activity list', async () => {
  const database = await postgresFixture();
  const folder = await mkdtemp(join(tmpdir(), 'studio-guidance-requests-'));
  let store;
  try {
    store = await StudioStore.connect(folder, database.env.DATABASE_URL, database.env.STUDIO_DATABASE_SCHEMA);
    const id = randomUUID();
    const types = new PostgresDocumentTypes(store);
    const audit = new PostgresAuditRecords(store);
    await types.startGuidanceRun({ id, sourceId: randomUUID(), sourceName: 'rules.txt', title: 'Abitur',
      model: 'local:8b', parameters: { temperature: 0.5, seed: 77, numPredict: 1200 } });
    const request = { name: 'Ollama document type guidance', body: { model: 'local:8b', stream: false,
      think: false, format: { type: 'object' }, messages: [
        { role: 'system', content: 'Write reusable guidance.' },
        { role: 'user', content: JSON.stringify({ currentGuidance: 'Existing rules', passages: [{ passage: 1, text: 'Source text' }] }) },
      ], options: { temperature: 0.5, seed: 77, num_predict: 1200 } } };
    await types.addGuidanceRequest(id, request);
    assert.deepEqual(await audit.guidanceDetail(id), { id, modelRequests: [request] });
    const page = await audit.list({ query: 'Abitur', page: 1, pageSize: 10, sort: 'created', direction: 'descending' });
    assert.equal(page.items.length, 1);
    assert.equal('modelRequests' in page.items[0], false);
  } finally {
    await store?.close();
    await database.close();
    await rm(folder, { recursive: true, force: true });
  }
});

test('PostgreSQL preserves saved work across reconnects, serializes concurrent saves and rolls back failed transactions', async (t) => {
  const database = await postgresFixture();
  const temp = await realpath(tmpdir());
  const folder = await realpath(await mkdtemp(join(temp, 'studio-pg-persistence-')));
  assert.equal(dirname(folder), temp);
  let store;
  try {
    store = await StudioStore.connect(folder, database.env.DATABASE_URL, database.env.STUDIO_DATABASE_SCHEMA);
    const settings = initialSettings();
    const classroom = randomUUID();
    const lesson = randomUUID();
    const source = randomUUID();
    const job = randomUUID();
    const timestamp = '2026-11-10T10:00:00.000Z';
    const draft = {
      title: 'Saved geography exam',
      instructions: '',
      warnings: [],
      teacherNotes: '',
      evidence: [],
      sections: [
        {
          id: randomUUID(),
          title: 'Directions',
          instructions: '',
          questions: [
            {
              id: randomUUID(),
              prompt: 'Name a cardinal direction.',
              points: 5,
              lines: 2,
              answer: 'North.',
              rubric: 'Correct direction.',
              citations: [],
            },
          ],
        },
      ],
    };
    await store.run(
      'INSERT INTO classrooms (id, title, subject, grade, language, updated) VALUES ($1, $2, $3, $4, $5, $6)',
      classroom,
      'Geography 5A',
      'Geography',
      'Grade 5',
      'en',
      timestamp,
    );
    await store.run('INSERT INTO lessons (id, class_id, title) VALUES ($1, $2, $3)', lesson, classroom, 'Maps');
    const created = await store.documents.create(settings, { classId: classroom, lessonId: lesson });
    const document = created.id;
    const savedDraft = await new DocumentChanges(store.documents).save(document, { edit: created.edit, settings, draft });
    await store.run(
      'INSERT INTO sources (id, doc_id, name, type, status, preview) VALUES ($1, $2, $3, $4, $5, $6)',
      source,
      document,
      'Teaching facts',
      'note',
      'ready',
      'Maps represent distances.',
    );
    await store.run(
      'INSERT INTO chunks (id, source_id, ordinal, text) VALUES ($1, $2, $3, $4)',
      randomUUID(),
      source,
      0,
      'Maps represent distances.',
    );
    const revision = await store.documents.addSnapshot(document, 'Teacher', draft, settings, job);
    await new DocumentChanges(store.documents).renameVersion(document, revision.id, 'Reviewed for 9B', 0);
    await store.run(
      'INSERT INTO jobs (id, doc_id, request_key, input, base_edit, created, stage, audit) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
      job,
      document,
      randomUUID(),
      JSON.stringify({ settings }),
      savedDraft.edit,
      timestamp,
      'succeeded',
      JSON.stringify({ id: job, stage: 'succeeded' }),
    );
    const beforeRestart = await store.documents.document(document);
    await store.close();
    store = undefined;
    store = await StudioStore.connect(folder, database.env.DATABASE_URL, database.env.STUDIO_DATABASE_SCHEMA);
    const persisted = await store.documents.document(document);
    assert.deepEqual(persisted, beforeRestart);
    assert.equal(persisted.context.classId, classroom);
    assert.equal(persisted.context.lessonId, lesson);
    assert.deepEqual(persisted.draft, draft);
    assert.equal(persisted.sources[0].id, source);
    assert.equal((await store.documents.snapshot(document, revision.id)).jobId, job);
    assert.equal((await store.documents.snapshot(document, revision.id)).name, 'Reviewed for 9B');
    assert.equal((await store.sources.chunks(source))[0].text, 'Maps represent distances.');
    assert.equal((await store.documents.list()).length, 1);
    await store.run(
      `INSERT INTO documents (id, updated, settings)
      SELECT gen_random_uuid(), NOW(), $1::json FROM generate_series(1, 260)`,
      JSON.stringify(settings),
    );
    assert.equal(
      (await store.documents.list()).some((item) => item.id === document),
      false,
    );
    const found = await store.documents.searchDocuments({ query: 'saved geography', page: 1 });
    assert.deepEqual(
      found.items.map((item) => item.id),
      [document],
    );
    assert.equal((await store.documents.searchDocuments({ query: '', page: 1 })).hasMore, true);
    assert.equal((await store.documents.searchDocuments({ query: '', page: 6 })).items.length, 11);
    const compactPage = await store.documents.searchDocuments({
      query: 'saved geography',
      page: 1,
      pageSize: 1,
      sort: 'title',
      direction: 'ascending',
    });
    assert.equal(compactPage.total, 1);
    assert.equal(compactPage.hasMore, false);
    assert.equal(compactPage.items[0].id, document);
    assert.equal((await new PostgresGenerationJobs(store).list(document)).length, 1);
    assert.deepEqual(await store.all('SELECT name FROM migrations ORDER BY name'), [
      { name: '001-initial.sql' },
      { name: '002-document-types.sql' },
      { name: '003-version-names.sql' },
      { name: '004-source-archive.sql' },
      { name: '005-class-materials.sql' },
      { name: '006-class-topics.sql' },
      { name: '007-revision-version-label.sql' },
      { name: '008-exam-grading.sql' },
      { name: '009-class-students.sql' },
      { name: '010-teacher-auth.sql' },
      { name: '011-teacher-runtime-role.sql' },
      { name: '012-teacher-session-read.sql' },
      { name: '013-separate-legacy-workspace.sql' },
      { name: '014-system-owner-default.sql' },
      { name: '015-document-type-curriculum.sql' },
      { name: '016-document-type-guidance-audit.sql' },
      { name: '017-document-type-guidance-result.sql' },
      { name: '018-document-type-guidance-model-requests.sql' },
    ]);
    const saved = await Promise.allSettled(
      [1, 2].map((number) =>
        new DocumentChanges(store.documents).save(document, {
          edit: persisted.edit,
          settings: { ...settings, brief: { ...settings.brief, brief: 'Edit ' + number } },
          draft,
        }),
      ),
    );
    assert.equal(saved.filter((result) => result.status === 'fulfilled').length, 1);
    const rejected = saved.find((result) => result.status === 'rejected');
    assert.equal(rejected.reason.kind, 'conflict');
    const current = await store.documents.document(document);
    await Promise.all([
      new DocumentChanges(store.documents).commit(document, current.edit, 'Teacher', false),
      new DocumentChanges(store.documents).commit(document, current.edit, 'Teacher', false),
    ]);
    assert.deepEqual(
      (await store.documents.snapshots(document)).map((snapshot) => snapshot.number),
      [3, 2, 1],
    );
    await assert.rejects(
      store.transaction(async () => {
        await store.run('UPDATE documents SET ready = 1 WHERE id = $1', document);
        throw new Error('Rollback fixture');
      }),
      /Rollback fixture/,
    );
    assert.equal((await store.documents.document(document)).ready, false);

    await t.test('material attachment looks up the ready material once and preserves its display name', async (t) => {
      await store.run(
        'INSERT INTO class_materials (class_id, source_id, display_name) VALUES ($1, $2, $3)',
        classroom,
        source,
        'Maps for Class 5A',
      );
      const target = await store.documents.create(settings, { classId: classroom, lessonId: null });
      const sources = new SourcesService(
        new PostgresSourceStorage(store),
        new LocalSourceFiles((id) => store.file(id)),
        new DemoIndex(),
      );
      const query = t.mock.method(store, 'one');

      const attached = await sources.attachMaterial(target.id, source);
      assert.equal(attached.name, 'Maps for Class 5A');
      assert.equal(attached.materialId, source);
      assert.equal((await store.sources.chunks(attached.id))[0].text, 'Maps represent distances.');
      assert.equal(query.mock.calls.filter(({ arguments: [sql] }) => sql.includes('FROM class_materials')).length, 1);
      assert.equal((await sources.attachMaterial(target.id, source)).id, attached.id);
      assert.equal((await store.documents.document(target.id)).sources.length, 1);
    });
  } finally {
    await store?.close();
    await database.close();
    await rm(folder, { recursive: true, force: true });
  }
});

test('deleting a protected document preserves revisions, grades, generation history and materials', async () => {
  const database = await postgresFixture();
  const temp = await realpath(tmpdir());
  const folder = await realpath(await mkdtemp(join(temp, 'studio-document-removal-')));
  assert.equal(dirname(folder), temp);
  let store;
  try {
    store = await StudioStore.connect(folder, database.env.DATABASE_URL, database.env.STUDIO_DATABASE_SCHEMA);
    const sources = new SourcesService(
      new PostgresSourceStorage(store),
      new LocalSourceFiles((id) => store.file(id)),
      new DemoIndex(),
    );
    const documents = new DocumentsService(store.documents, new DocumentChanges(store.documents), {}, sources,
      { currentSnapshot: async () => { throw new Error('No document type in this fixture.'); } });
    const classId = randomUUID();
    const studentId = randomUUID();
    const document = await store.documents.create(initialSettings());
    const otherDocument = await store.documents.create(initialSettings());
    const sharedSource = randomUUID();
    const referencedSource = randomUUID();
    const ownedSource = randomUUID();
    const externalSource = randomUUID();
    const revisionId = randomUUID();
    const jobId = randomUUID();
    const linkedJobId = randomUUID();
    const studentSubmissionId = randomUUID();
    const timestamp = new Date().toISOString();
    const draft = { title: 'Removal test', instructions: '', teacherNotes: '', evidence: [], warnings: [], sections: [] };

    await store.run(
      "INSERT INTO classrooms (id, title, subject, grade, language, updated) VALUES ($1, 'Geography', 'Geography', '5', 'en', $2)",
      classId,
      timestamp,
    );
    await store.run(
      "INSERT INTO class_students (id, class_id, name) VALUES ($1, $2, 'Student')",
      studentId,
      classId,
    );
    for (const [id, name, originalId] of [
      [sharedSource, 'Shared.txt', null],
      [referencedSource, 'Referenced.txt', null],
      [ownedSource, 'Owned.txt', null],
      [externalSource, 'Copy.txt', referencedSource],
    ]) {
      await store.run(
        "INSERT INTO sources (id, doc_id, name, type, file_ext, status, original_id) VALUES ($1, $2, $3, 'file', '.txt', 'ready', $4)",
        id,
        id === externalSource ? otherDocument.id : document.id,
        name,
        originalId,
      );
    }
    await store.run('INSERT INTO class_materials (class_id, source_id) VALUES ($1, $2)', classId, sharedSource);
    for (const id of [sharedSource, referencedSource, ownedSource]) {
      await writeFile(store.file(id), id);
      await store.run(
        'INSERT INTO chunks (id, source_id, ordinal, text) VALUES ($1, $2, 0, $3)',
        randomUUID(),
        id,
        id,
      );
    }
    await store.run(
      'INSERT INTO jobs (id, doc_id, request_key, input, base_edit, created, stage, audit) VALUES ($1, $2, $3, $4, 0, $5, $6, $7)',
      jobId,
      document.id,
      randomUUID(),
      '{}',
      timestamp,
      'succeeded',
      '{}',
    );
    await store.run(
      'INSERT INTO jobs (id, doc_id, request_key, input, base_edit, created, stage, audit) VALUES ($1, $2, $3, $4, 0, $5, $6, $7)',
      linkedJobId,
      otherDocument.id,
      randomUUID(),
      '{}',
      timestamp,
      'succeeded',
      JSON.stringify({ adaptedDocumentId: document.id }),
    );
    await store.run(
      "INSERT INTO revisions (id, doc_id, number, kind, created, draft, settings, job_id) VALUES ($1, $2, 1, 'Ready', $3, $4, $5, $6)",
      revisionId,
      document.id,
      timestamp,
      JSON.stringify(draft),
      JSON.stringify(document.settings),
      jobId,
    );
    await store.run('INSERT INTO grading_profiles (revision_id, scale) VALUES ($1, NULL)', revisionId);
    await store.run(
      `INSERT INTO grading_submissions
       (id, revision_id, paper_code, create_key, create_digest, student_id, state, extracted_text, answers, review)
       VALUES ($1, $2, 'P-1', $3, 'digest', $4, 'review', 'paper', '[]', '{}')`,
      studentSubmissionId,
      revisionId,
      randomUUID(),
      studentId,
    );

    await assert.rejects(documents.remove(document.id, document.updated), /submissions/);

    assert.equal((await store.documents.document(document.id)).id, document.id);
    for (const [table, column, id] of [
      ['revisions', 'id', revisionId],
      ['grading_profiles', 'revision_id', revisionId],
      ['grading_submissions', 'id', studentSubmissionId],
      ['jobs', 'id', jobId],
      ['sources', 'id', ownedSource],
      ['chunks', 'source_id', ownedSource],
      ['class_students', 'id', studentId],
    ]) {
      assert.ok(await store.one('SELECT 1 FROM ' + table + ' WHERE ' + column + ' = $1', id), table);
    }
    assert.equal((await store.one("SELECT audit->>'adaptedDocumentId' AS target FROM jobs WHERE id = $1", linkedJobId)).target, document.id);
    assert.equal(await readFile(store.file(ownedSource), 'utf8'), ownedSource);
    assert.equal(await readFile(store.file(sharedSource), 'utf8'), sharedSource);
    assert.equal(await readFile(store.file(referencedSource), 'utf8'), referencedSource);
    assert.deepEqual(await store.all('SELECT source_id FROM chunks WHERE source_id = $1', sharedSource), [
      { source_id: sharedSource },
    ]);

    const blockedDocument = await store.documents.create(initialSettings());
    const blockedSource = randomUUID();
    await store.run(
      "INSERT INTO sources (id, doc_id, name, type, file_ext, status) VALUES ($1, $2, 'Blocked.txt', 'file', '.txt', 'error')",
      blockedSource,
      blockedDocument.id,
    );
    await mkdir(store.file(blockedSource));
    await writeFile(join(store.file(blockedSource), 'keep.txt'), 'Keep the document on failure.');
    await assert.rejects(documents.remove(blockedDocument.id, blockedDocument.updated), {
      message: 'Could not remove the source files. Check the local data directory and try again.',
    });
    assert.equal((await store.documents.document(blockedDocument.id)).id, blockedDocument.id);
    assert.deepEqual(await store.all('SELECT id FROM sources WHERE id = $1', blockedSource), [{ id: blockedSource }]);
  } finally {
    await store?.close();
    await database.close();
    await rm(folder, { recursive: true, force: true });
  }
});

test('portable backup preserves database records and original files in a new workspace', async () => {
  const database = await postgresFixture();
  const restoredSchema = 'studio_test_' + randomUUID().replaceAll('-', '');
  const temp = await realpath(tmpdir());
  const folder = await realpath(await mkdtemp(join(temp, 'studio-pg-backup-')));
  assert.equal(dirname(folder), temp);
  const data = join(folder, 'original');
  const restoredData = join(folder, 'restored');
  const backup = join(folder, 'backup');
  const env = { ...process.env, ...database.env, STUDIO_DATA: data };
  const run = promisify(runFile);
  const backupCommand = (...args) => run(process.execPath, ['scripts/studio-backup.mjs', ...args], { env });
  let store;
  try {
    store = await StudioStore.connect(data, database.env.DATABASE_URL, database.env.STUDIO_DATABASE_SCHEMA);
    const document = await store.documents.create(initialSettings('Worksheet'));
    const revision = await store.documents.addSnapshot(
      document.id,
      'Ready',
      { title: 'Backup exam', instructions: '', teacherNotes: '', evidence: [], warnings: [], sections: [] },
      document.settings,
    );
    const scope = { doc: document.id, version: revision.id };
    const grading = new PostgresGradingStore(store);
    const { id } = await grading.create(
      scope,
      randomUUID(),
      'digest',
      { paperCode: 'P-12', scale: null, answers: [], extractedText: 'Test answer' },
      { suggestions: [], issues: [], feedback: '', decisions: [], run: null },
    );
    const stale = await grading.read(scope, id);
    assert.equal(stale.state, 'grading');
    assert.equal(stale.claim, stale.runKey);
    await grading.recover();
    stale.state = 'review';
    assert.equal(await grading.save(stale), false);
    const sourceId = randomUUID();
    await store.run(
      "INSERT INTO sources (id, doc_id, name, type, file_ext, status) VALUES ($1, $2, 'Map.txt', 'file', '.txt', 'ready')",
      sourceId,
      document.id,
    );
    await writeFile(store.file(sourceId), 'A map legend explains symbols.');
    const [classId, topicId, libraryId] = [randomUUID(), randomUUID(), randomUUID()];
    await store.run(
      "INSERT INTO classrooms (id, title, subject, grade, language, updated) VALUES ($1, 'Geography 5', 'Geography', '5', 'en', now())",
      classId,
    );
    await store.run("INSERT INTO class_topics (id, class_id, title) VALUES ($1, $2, 'Map skills')", topicId, classId);
    await store.run(
      "INSERT INTO sources (id, name, type, file_ext, status) VALUES ($1, 'Teacher map guide', 'file', '.txt', 'ready')",
      libraryId,
    );
    await store.run('INSERT INTO class_materials (class_id, source_id) VALUES ($1, $2)', classId, libraryId);
    await store.run(
      'INSERT INTO class_material_topics (class_id, source_id, topic_id) VALUES ($1, $2, $3)',
      classId,
      libraryId,
      topicId,
    );
    await writeFile(store.file(libraryId), 'The scale shows real-world distances.');
    await store.close();
    store = undefined;
    await backupCommand('create', backup);
    assert.match((await backupCommand('inspect', backup)).stdout, /original uploads/);
    const manifestPath = join(backup, 'classroom-studio-backup.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
    const restoreArgs = ['restore', backup, restoredSchema, restoredData];
    const restore = () => backupCommand(...restoreArgs);

    await writeFile(manifestPath, JSON.stringify({ ...manifest, migrations: ['000-incompatible.sql'] }));
    await assert.rejects(restore(), /same database migrations/);
    await assert.rejects(access(restoredData), { code: 'ENOENT' });

    await writeFile(manifestPath, JSON.stringify(manifest));
    const interruptedCopy = 'data:text/javascript,' + encodeURIComponent(`
      import fs from 'node:fs/promises';
      import { syncBuiltinESMExports } from 'node:module';
      const open = fs.open;
      let uploadWrites = 0;
      fs.open = (path, flags, ...args) => {
        if (flags === 'wx' && ++uploadWrites === 2) throw new Error('Simulated upload copy failure');
        return open(path, flags, ...args);
      };
      syncBuiltinESMExports();
    `);
    await assert.rejects(
      run(process.execPath, ['--import', interruptedCopy, 'scripts/studio-backup.mjs', ...restoreArgs], { env }),
      /Simulated upload copy failure/,
    );
    await assert.rejects(access(restoredData), { code: 'ENOENT' });

    const invalidRecords = structuredClone(manifest);
    invalidRecords.records.sources[0].status = 'invalid';
    await writeFile(manifestPath, JSON.stringify(invalidRecords));
    await assert.rejects(restore(), /sources_status_check/);
    await assert.rejects(access(restoredData), { code: 'ENOENT' });

    await writeFile(manifestPath, JSON.stringify(manifest));
    await restore();
    await assert.rejects(restore(), /does not already exist/);
    store = await StudioStore.connect(restoredData, database.env.DATABASE_URL, restoredSchema);
    const restoredGrading = new PostgresGradingStore(store);
    assert.equal(await restoredGrading.profile(scope), null);
    const restoredPaper = await restoredGrading.read(scope, id);
    assert.equal(restoredPaper.extractedText, 'Test answer');
    assert.equal(restoredPaper.state, 'failed');
    assert.equal((await store.documents.document(document.id)).sources[0].id, sourceId);
    assert.equal(await readFile(store.file(sourceId), 'utf8'), 'A map legend explains symbols.');
    assert.equal(await readFile(store.file(libraryId), 'utf8'), 'The scale shows real-world distances.');
    assert.deepEqual(await store.one('SELECT title FROM class_topics WHERE id = $1', topicId), { title: 'Map skills' });
    assert.deepEqual(await store.one('SELECT topic_id FROM class_material_topics WHERE source_id = $1', libraryId), {
      topic_id: topicId,
    });
  } finally {
    await store?.close();
    await dropTestSchema(restoredSchema);
    await database.close();
    await rm(folder, { recursive: true, force: true });
  }
});

test('removing an unreadable source tolerates a missing file and preserves the record after other file errors', async () => {
  const database = await postgresFixture();
  const temp = await realpath(tmpdir());
  const folder = await realpath(await mkdtemp(join(temp, 'studio-source-removal-')));
  assert.equal(dirname(folder), temp);
  let store;
  try {
    store = await StudioStore.connect(folder, database.env.DATABASE_URL, database.env.STUDIO_DATABASE_SCHEMA);
    const service = new SourcesService(
      new PostgresSourceStorage(store),
      new LocalSourceFiles((id) => store.file(id)),
      new DemoIndex(),
    );
    const doc = await store.documents.create(initialSettings());
    const id = randomUUID();
    const path = store.file(id);
    const sentinel = join(path, 'keep.txt');
    await store.run(
      "INSERT INTO sources (id, doc_id, name, type, file_ext, status) VALUES ($1, $2, 'Unreadable.txt', 'file', '.txt', 'error')",
      id,
      doc.id,
    );

    await mkdir(path);
    await writeFile(sentinel, 'Preserve this file.');
    await assert.rejects(service.remove(doc.id, id), {
      message: 'Could not remove the file. Check the local data directory and try again.',
    });
    assert.equal((await store.documents.document(doc.id)).sources[0].id, id);
    assert.equal(await readFile(sentinel, 'utf8'), 'Preserve this file.');

    await unlink(sentinel);
    await rmdir(path);
    assert.equal((await service.remove(doc.id, id)).id, id);
    assert.deepEqual((await store.documents.document(doc.id)).sources, []);
  } finally {
    await store?.close();
    await database.close();
    await rm(folder, { recursive: true, force: true });
  }
});
