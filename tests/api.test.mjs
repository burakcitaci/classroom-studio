import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { randomUUID } from 'node:crypto';
import { Client } from 'pg';
import { apiClient, pdf, readZip, until, word } from './fixtures.mjs';
import { postgresFixture } from './postgres-fixture.mjs';

const port = 4371;
const client = apiClient('http://127.0.0.1:' + port);
let folder;
let database;
let server;
let output = '';

async function start() {
  server = spawn(process.execPath, ['dist/api/apps/api/src/main.js'], {
    env: {
      ...process.env,
      ...database.env,
      STUDIO_PROVIDER: 'demo',
      STUDIO_PORT: String(port),
      STUDIO_DATA: folder,
      NODE_ENV: 'test',
      STUDIO_TEST_DELAY: '500',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  server.stdout.on('data', (data) => {
    output += data;
  });
  server.stderr.on('data', (data) => {
    output += data;
  });
  await until(async () => {
    if (server.exitCode !== null) throw new Error(output);
    return client.json('/status').catch(() => null);
  }, { timeout: 30_000 }).catch((error) => { throw new Error(output || error.message, { cause: error }); });
}

async function stop() {
  if (!server || server.exitCode !== null || server.signalCode) return;
  const exited = once(server, 'exit');
  server.kill();
  await exited;
}

before(async () => {
  database = await postgresFixture();
  folder = await mkdtemp(join(tmpdir(), 'classroom-api-'));
  await start();
  await client.authenticate();
});
test('teacher library links only selected classes and rejects foreign owners', async () => {
  const second = apiClient('http://127.0.0.1:' + port);
  await second.authenticate();
  const createClass = (api, title) => api.json('/classes', { method: 'POST', body: { title, subject: 'Geography', grade: '10' } });
  const [classA, classB, foreignClass] = await Promise.all([
    createClass(client, 'Library A'), createClass(client, 'Library B'), createClass(second, 'Library foreign'),
  ]);
  const file = new FormData();
  file.set('file', new Blob(['Weather is the state of the atmosphere.']), 'weather.txt');
  const source = await client.json('/library/upload', { method: 'POST', body: file });
  await until(async () => (await client.json('/library')).find((item) => item.id === source.id)?.status === 'ready');
  assert.equal((await client.json('/library')).some((item) => item.id === source.id), true);
  assert.equal((await second.json('/library')).some((item) => item.id === source.id), false);
  assert.equal((await client.send('/classes/' + foreignClass.id + '/materials', { method: 'POST', body: { source_id: source.id } })).status, 403);
  assert.equal((await second.send('/classes/' + classA.id + '/materials', { method: 'POST', body: { source_id: source.id } })).status, 403);
  assert.equal((await second.send('/classes/' + classA.id + '/materials/' + source.id, { method: 'DELETE' })).status, 403);
  await client.json('/classes/' + classA.id + '/materials', { method: 'POST', body: { source_id: source.id } });
  const librarySource = (await client.json('/library')).find((item) => item.id === source.id);
  assert.equal(librarySource.file_ext, '.txt');
  assert.equal(typeof librarySource.chunkCount, 'number');
  assert.ok(librarySource.chunkCount > 0);
  assert.deepEqual(librarySource.linked_classes, [{
    class_id: classA.id, class_name: 'Library A', display_name: 'weather.txt', source_id: source.id,
  }]);
  assert.equal((await client.json('/classes/' + classB.id + '/library')).materials.some((item) => item.id === source.id), false);
  const inB = await client.send('/documents', { method: 'POST', body: {
    kind: 'Exam', context: { classId: classB.id, lessonId: null },
    selection: { topics: [], materials: [{ id: source.id, role: 'content' }] },
  } });
  assert.equal(inB.status, 400);
  assert.equal((await client.json('/classes/' + classA.id + '/library')).materials.some((item) => item.id === source.id), true);
  assert.equal((await client.send('/classes/' + classA.id + '/materials', { method: 'POST', body: { source_id: source.id } })).status, 409);
  const document = await client.json('/documents', { method: 'POST', body: {
    kind: 'Exam', context: { classId: classA.id, lessonId: null },
    selection: { topics: [], materials: [{ id: source.id, role: 'content' }] },
  } });
  const copiedSource = document.sources.find((item) => item.materialId === source.id);
  assert.ok(copiedSource);
  const databaseClient = new Client({ connectionString: database.env.DATABASE_URL,
    options: '-c search_path=' + database.env.STUDIO_DATABASE_SCHEMA });
  await databaseClient.connect();
  const chunkIds = async () => (await databaseClient.query('SELECT id FROM chunks WHERE source_id = $1 ORDER BY ordinal', [copiedSource.id])).rows;
  const before = await chunkIds();
  assert.ok(before.length);
  assert.equal((await client.send('/classes/' + classA.id + '/materials/' + source.id, { method: 'DELETE' })).status, 204);
  assert.deepEqual(await chunkIds(), before);
  await databaseClient.end();
  assert.equal((await client.json('/documents/' + document.id)).sources.some((item) => item.id === copiedSource.id), true);
  const teacherLibrary = await client.json('/library');
  assert.deepEqual(teacherLibrary.map((item) => item.id), [source.id]);
  assert.deepEqual(teacherLibrary[0].linked_classes, []);
  assert.equal(teacherLibrary[0].used_by_documents, true);
  assert.equal(teacherLibrary[0].deletable, false);
  const uploadedDocument = await client.json('/documents', { method: 'POST', body: {
    kind: 'Exam', context: { classId: classB.id, lessonId: null },
  } });
  const documentSource = await client.upload(uploadedDocument.id, 'document-source.txt', Buffer.from('A class source.'));
  assert.equal((await client.json('/classes/' + classB.id + '/library')).materials.some((item) => item.id === documentSource.id), true);
});
test('teacher accounts cannot see or open each other’s workspace resources', async () => {
  const databaseClient = new Client({
    connectionString: database.env.DATABASE_URL,
    options: '-c search_path=' + database.env.STUDIO_DATABASE_SCHEMA,
  });
  await databaseClient.connect();
  const legacyClassId = randomUUID();
  try {
    await databaseClient.query(
      `INSERT INTO classrooms (id, title, subject, grade, language, updated, owner_id)
       VALUES ($1, 'Pre-login classroom', 'History', '10', 'en', now(), $2)`,
      [legacyClassId, '00000000-0000-0000-0000-000000000001'],
    );
  } finally {
    await databaseClient.end();
  }
  const other = apiClient('http://127.0.0.1:' + port);
  const ownClass = await client.json('/classes', {
    method: 'POST', body: { title: 'Private first teacher', subject: 'History', grade: '10' },
  });
  const ownDocument = await client.create();
  await other.authenticate();
  assert.ok((await other.json('/auth/me')).email);
  const otherClass = await other.json('/classes', {
    method: 'POST', body: { title: 'Private second teacher', subject: 'Ethics', grade: '11' },
  });
  const classes = await other.json('/classes');
  assert.equal(classes.some((item) => item.id === ownClass.id), false);
  assert.equal(classes.some((item) => item.id === legacyClassId), false);
  assert.equal(classes.some((item) => item.id === otherClass.id), true);
  assert.equal((await client.json('/classes')).some((item) => item.id === legacyClassId), false);
  assert.equal((await other.send('/documents/' + ownDocument.id)).status, 404);
  assert.equal((await client.send('/classes/' + otherClass.id)).status, 404);
});
test('deletion checks the document timestamp while class and roster protections remain', async () => {
  const remove = (path, body) => client.send(path, { method: 'DELETE', body });
  const doc = await client.create();
  const path = '/documents/' + doc.id;
  assert.equal((await remove(path)).status, 400);
  assert.equal((await remove(path + '?updated=2020-01-01T00:00:00.000Z')).status, 409);
  assert.equal((await remove(path + '?updated=' + encodeURIComponent(doc.updated))).status, 204);
  assert.equal((await client.send(path)).status, 404);

  const room = await client.json('/classes', {
    method: 'POST', body: { title: 'Delete guard', subject: 'History', grade: '10' },
  });
  const url = '/classes/' + room.id;
  const expected = { title: room.title, archived: false };
  await client.json(url + '/students', { method: 'POST', body: { name: 'Test Student' } });
  const [student] = await client.json(url + '/students');
  const person = url + '/students/' + student.id;
  assert.equal((await remove(url, expected)).status, 409);
  assert.equal((await remove(person, { name: 'Outdated' })).status, 409);
  assert.equal((await remove(person, { name: student.name })).status, 204);
  assert.equal((await remove(url, { ...expected, archived: true })).status, 409);
  assert.equal((await remove(url, expected)).status, 204);
});

test('grading keeps private answers separate and requires an explicit verified score', async () => {
  const doc = await client.create();
  const questionId = randomUUID();
  const draft = {
    title: 'Arithmetic',
    instructions: '',
    warnings: [],
    teacherNotes: '',
    evidence: [],
    sections: [
      {
        id: randomUUID(),
        title: 'Math',
        instructions: '',
        questions: [
          {
            id: questionId,
            prompt: '6 x 7?',
            points: 10,
            lines: 1,
            answer: '42',
            rubric: 'Correct result',
            citations: [],
          },
        ],
      },
    ],
  };
  const { edit } = await client.update(doc, { draft });
  const path = '/documents/' + doc.id;
  const post = (body, key) => ({ method: 'POST', body, key });
  const version = await client.json(path + '/versions', post({ edit, kind: 'Ready' }));
  const root = path + '/versions/' + version.id + '/grading';
  for (const [name, bytes] of [
    ['a.txt', 'Q1\n42'],
    ['a.docx', await word('42')],
    ['a.pdf', pdf('42')],
  ]) {
    const form = new FormData();
    form.append('file', new Blob([bytes]), name);
    const preview = await client.json(root + '/preview', post(form));
    assert.match(preview.extractedText, /42/);
  }
  const upload = (code, text) => {
    const form = new FormData();
    form.append('file', new Blob([text]), 'paper.txt');
    form.append('paperCode', code);
    form.append('scale', JSON.stringify([{minPercent:90,label:'A'},{minPercent:0,label:'B'}]));
    return post(form, randomUUID());
  };
  const create = upload('P-017', 'Q1\n42');
  const paper = await client.json(root + '/submissions', create);
  assert.equal((await client.json(root + '/submissions', create)).id, paper.id);
  const url = root + '/submissions/' + paper.id;
  assert.ok(['grading', 'review'].includes(paper.state));
  const result = await until(async () => {
    const r = await client.json(url);
    return r.state === 'review' && r;
  });
  assert.equal(result.suggestedScore.earned, 10);
  assert.equal(result.progress, 1);
  const [row] = await client.json(root + '/submissions');
  assert.equal(row.suggestedScore.earned, 10);
  assert.equal(row.teacherScore, null);
  assert.equal((await client.json(path + '/activity')).submissions[0].waiting, 1);
  assert.doesNotMatch(JSON.stringify(row), /answers|suggestions|extractedText|feedback|decisions|quote/);
  assert.equal((await client.send(url + '/finalize', post({ edit: result.edit, confirm: true }))).status, 400);
  const save = {
    method: 'PATCH',
    body: {
      edit: result.edit,
      feedback: 'Private sentinel',
      decisions: [
        { criterionId: result.suggestions[0].criterionId, action: 'manual', points: 8, comment: '' },
      ],
    },
  };
  const saved = await client.json(url + '/review', save);
  assert.equal((await client.send(url + '/review', save)).status, 409);
  const final = await client.json(url + '/finalize', post({ edit: saved.edit, confirm: true }));
  const [verifiedRow] = await client.json(root + '/submissions');
  assert.equal(verifiedRow.teacherScore.earned, 8);
  assert.deepEqual((await client.json(path + '/activity')).submissions, []);
  assert.equal(final.finalScore.label, 'B');
  assert.equal(final.suggestedScore.label, 'A');
  assert.equal((await client.json(url)).state, 'finalized');
  assert.equal((await client.send(url + '/manual', post({ edit: final.edit }))).status, 404);

  const createClass = (name) => client.json('/classes', post({ title: name, subject: 'Biology', grade: '10' }));
  const firstRoom = await createClass('10A');
  const secondRoom = await createClass('10B');
  const endpoint = url + '/identity';
  const identity = {
    edit: final.edit,
    studentName: 'Alex Lee',
    examDate: '2026-04-04',
    link: { action: 'add', classId: firstRoom.id },
  };
  const changeIdentity = (body) => ({ method:'PATCH', body });
  assert.equal((await client.send(endpoint,changeIdentity({...identity, examDate:'2026-02-31'}))).status,400);
  const linked = await client.json(endpoint, changeIdentity(identity));
  assert.equal(linked.state,'finalized');
  assert.deepEqual(linked.finalScore,final.finalScore);
  assert.deepEqual(linked.answers,final.answers);
  assert.equal((await client.send(endpoint,changeIdentity(identity))).status,409);
  const listStudents = '/classes/' + firstRoom.id + '/students';
  const [person] = await client.json(listStudents);
  assert.equal(person.id,linked.studentId);
  assert.equal((await client.send(listStudents + '/' + person.id, { method: 'DELETE', body: { name: person.name } })).status, 409);
  assert.equal(person.paperCount,1);
  assert.equal(person.lastExamDate,identity.examDate);
  const crossClass = { ...identity, edit:linked.edit, link:{ action:'link',classId:secondRoom.id, studentId:person.id } };
  assert.equal((await client.send(endpoint,changeIdentity(crossClass))).status,400);
  assert.equal((await client.send(endpoint,changeIdentity({...identity, edit:linked.edit}))).status,409);
  assert.equal((await client.json(listStudents)).length,1);
  assert.equal((await client.json(url)).studentId,person.id);

  const other = await client.create();
  assert.equal((await client.send(url.replace(doc.id, other.id))).status, 404);
  const second = await client.json(root+'/submissions',upload('P-018','No heading'));
  const secondUrl = root+'/submissions/'+second.id;
  assert.equal((await client.send(secondUrl+'/answers',{method:'PATCH',body:{edit:0,answers:[{questionId,kind:'blank'}]}})).status,404);
  assert.equal((await client.send(secondUrl+'/remap',post({edit:0,confirmReset:true}))).status,404);
  const tampered = upload('P-019','Q1\n42');
  tampered.body.append('answers','[]');
  assert.equal((await client.send(root+'/submissions',tampered)).status,400);
  const unmatched = await until(async () => {
    const r = await client.json(secondUrl);
    return r.state === 'review' && r;
  });
  assert.deepEqual(unmatched.decisions, []);
  assert.equal(unmatched.progress, 1);
  assert.equal(unmatched.suggestedScore, null);
  const reviewed = await client.json(secondUrl + '/review', {
    method: 'PATCH',
    body: {
      edit: unmatched.edit,
      decisions: [{ criterionId: questionId + '/summary', points: 0, action: 'manual', comment: '' }],
      feedback: '',
    },
  });
  const verified = await client.json(secondUrl + '/finalize', post({ edit: reviewed.edit, confirm: true }));
  assert.equal(verified.finalScore.earned, 0);
  assert.equal((await client.send(secondUrl + '?edit=' + verified.edit, { method: 'DELETE' })).status, 204);
  const current = await client.doc(doc.id);
  assert.equal(current.sources.length, 0);
  assert.doesNotMatch(JSON.stringify(current), /Private sentinel/);
  const deleted = await client.send(path + '?updated=' + encodeURIComponent(current.updated), { method: 'DELETE' });
  assert.equal(deleted.status, 409);
  assert.match((await deleted.json()).message, /submissions/);
  assert.equal((await client.doc(doc.id)).id, doc.id);
  assert.equal((await client.json(url)).studentId, person.id);
});
after(async () => {
  await stop();
  await database?.close();
  if (folder) await rm(folder, { recursive: true, force: true });
});

test('simpler wording previews preserve the original and save one separate copy with sources', async () => {
  const classroom = await client.json('/classes', {
    method: 'POST',
    body: { title: 'Simpler wording class', subject: 'Geography', grade: '5' },
  });
  let original = await client.json('/documents', {
    method: 'POST',
    body: { kind: 'Worksheet', context: { classId: classroom.id, lessonId: null } },
  });
  const path = '/documents/' + original.id;
  const note = await client.json(path + '/notes', {
    method: 'POST',
    body: { name: 'Weather notes', text: 'Weather describes conditions over a short time.' },
  });
  await client.sourcesReady(original.id, [note]);
  original = await client.update(original, {
    settings: {
      ...original.settings,
      brief: { ...original.settings.brief, brief: 'Create a worksheet about weather.' },
      sources: [{ id: note.id, role: 'content' }],
    },
  });
  const baseline = await client.attempt(original, original.settings);
  assert.equal((await client.terminal(original.id, baseline)).stage, 'succeeded');
  original = await client.doc(original.id);
  const evidence = original.draft.evidence[0];
  assert.ok(evidence);
  const draft = {
    title: 'Weather worksheet',
    instructions: 'Utilize the notes in order to answer.',
    teacherNotes: 'Keep private',
    warnings: [],
    evidence: [evidence],
    sections: [
      {
        id: randomUUID(),
        title: 'Weather',
        instructions: 'Utilize complete sentences.',
        questions: [
          {
            id: randomUUID(),
            prompt: 'Provide an explanation of weather.',
            points: 2,
            lines: 3,
            answer: 'Conditions over a short time.',
            rubric: 'Two points for short-term conditions.',
            citations: [evidence.id],
          },
        ],
      },
    ],
  };
  const doc = await client.update(original, {
    draft,
    settings: { ...original.settings, sources: [{ id: note.id, role: 'content' }] },
  });
  const settings = { ...doc.settings, adaptation: 'simpler-wording' };
  const key = randomUUID();
  const job = await client.attempt(doc, settings, key);
  assert.equal((await client.attempt(doc, settings, key)).id, job.id);
  const completed = await client.terminal(doc.id, job);
  assert.equal(completed.stage, 'succeeded', completed.error);
  assert.equal(completed.adaptationPreview.draft.sections[0].questions[0].prompt, 'Explain weather.');
  assert.deepEqual(completed.adaptationPreview.original, draft);
  assert.deepEqual(await client.doc(doc.id), doc);
  assert.equal((await client.json(path + '/versions')).length, 1);
  const summary = (await client.json(path + '/activity')).jobs.find((item) => item.id === job.id);
  assert.equal(summary.hasPreview, true);
  assert.equal(summary.settings.adaptation, 'simpler-wording');
  const save = () => client.json(path + '/adaptations/' + job.id, { method: 'POST', body: { edit: doc.edit } });
  const [copy, repeated] = await Promise.all([save(), save()]);
  assert.equal(copy.id, repeated.id);
  assert.notEqual(copy.id, doc.id);
  assert.equal(copy.ready, false);
  assert.equal(copy.context.classId, classroom.id);
  assert.equal(copy.draft.title, 'Weather worksheet – simpler wording');
  assert.deepEqual(copy.draft.sections[0].questions[0], {
    ...draft.sections[0].questions[0],
    prompt: 'Explain weather.',
  });
  assert.equal(copy.draft.teacherNotes, draft.teacherNotes);
  assert.notEqual(copy.sources[0].id, note.id);
  assert.equal(copy.draft.evidence[0].sourceId, copy.sources[0].id);
  assert.equal(copy.settings.sources[0].id, copy.sources[0].id);
  assert.deepEqual(await client.doc(doc.id), doc);
  assert.equal((await save()).id, copy.id);
  const other = await client.create();
  assert.equal(
    (
      await client.send('/documents/' + other.id + '/adaptations/' + job.id, {
        method: 'POST',
        body: { edit: other.edit },
      })
    ).status,
    404,
  );

  const next = await client.attempt(doc, settings);
  await client.terminal(doc.id, next);
  const changed = await client.update(doc, { draft: { ...draft, title: 'Teacher edited original' } });
  assert.equal(
    (await client.send(path + '/adaptations/' + next.id, { method: 'POST', body: { edit: changed.edit } })).status,
    409,
  );
  assert.equal(
    (
      await client.send(path + '/jobs', {
        method: 'POST',
        key: randomUUID(),
        body: { edit: changed.edit, settings: { ...settings, questionId: draft.sections[0].questions[0].id } },
      })
    ).status,
    400,
  );
  assert.equal(
    (
      await client.send('/documents/' + other.id + '/jobs', {
        method: 'POST',
        key: randomUUID(),
        body: { edit: other.edit, settings: { ...other.settings, adaptation: 'simpler-wording' } },
      })
    ).status,
    400,
  );
});

test('startup reports an occupied API port and exits without leaving its database pool open', async () => {
  const duplicate = spawn(process.execPath, ['dist/api/apps/api/src/main.js'], {
    env: {
      ...process.env,
      ...database.env,
      STUDIO_PROVIDER: 'demo',
      STUDIO_PORT: String(port),
      STUDIO_DATA: folder,
      NODE_ENV: 'test',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let diagnostic = '';
  duplicate.stdout.on('data', (data) => {
    diagnostic += data;
  });
  duplicate.stderr.on('data', (data) => {
    diagnostic += data;
  });
  const timeout = setTimeout(() => duplicate.kill(), 10_000);
  try {
    const [code, signal] = await once(duplicate, 'close');
    assert.equal(signal, null, diagnostic);
    assert.equal(code, 1, diagnostic);
    assert.match(diagnostic, /EADDRINUSE/);
    assert.match(diagnostic, /Stop the existing API process/);
    assert.ok(await client.json('/status'));
  } finally {
    clearTimeout(timeout);
    if (duplicate.exitCode === null && duplicate.signalCode === null) duplicate.kill();
  }
});

test('API exits after its launcher is forcibly terminated and the same port can be reused repeatedly', async () => {
  const orphanClient = apiClient('http://127.0.0.1:4373');
  for (let attempt = 0; attempt < 3; attempt++) {
    const launcherScript = `
      import { spawn } from 'node:child_process';
      const api = spawn(process.execPath, ['dist/api/apps/api/src/main.js'], {
        stdio: ['ignore', 'inherit', 'inherit'],
        windowsHide: true,
      });
      console.log('API_PID=' + api.pid);
    `;
    const launcher = spawn(process.execPath, ['--input-type=module', '-e', launcherScript], {
      env: {
        ...process.env,
        ...database.env,
        STUDIO_PROVIDER: 'demo',
        STUDIO_PORT: '4373',
        STUDIO_DATA: folder,
        NODE_ENV: 'test',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    });
    let diagnostic = '';
    launcher.stdout.on('data', (data) => {
      diagnostic += data;
    });
    launcher.stderr.on('data', (data) => {
      diagnostic += data;
    });
    const closed = once(launcher, 'close');
    try {
      await until(async () => {
        assert.equal(launcher.exitCode, null, diagnostic);
        return orphanClient.json('/status').catch(() => null);
      });
      // Kill only the launcher, not its process tree: this reproduces a lost
      // terminal/runner without giving the API a chance to receive a signal.
      if (process.platform === 'win32') {
        execFileSync('taskkill.exe', ['/PID', String(launcher.pid), '/F'], { windowsHide: true, stdio: 'pipe' });
      } else {
        launcher.kill('SIGKILL');
      }
      await until(() =>
        orphanClient.json('/status').then(
          () => false,
          () => true,
        ),
      );
      await closed;
      await assert.rejects(orphanClient.json('/status'));
      assert.ok(await client.json('/status'));
    } finally {
      if (launcher.exitCode === null && launcher.signalCode === null) launcher.kill('SIGKILL');
      const apiPid = Number(/API_PID=(\d+)/.exec(diagnostic)?.[1]);
      if (apiPid) {
        try {
          process.kill(apiPid, 'SIGKILL');
        } catch (error) {
          if (error.code !== 'ESRCH') throw error;
        }
      }
    }
  }
});

test('extracts real TXT, PDF and DOCX; reports missing text and denies invalid uploads and origins', async () => {
  assert.equal((await client.send('/documents/invalid-id')).status, 404);
  const doc = await client.create();
  const text = await client.upload(doc.id, 'Sample.txt', 'Carbon enters plants from the air.');
  const validPdf = await client.upload(doc.id, 'Notes.pdf', pdf('Carbon moves through living organisms.'));
  const validWord = await client.upload(doc.id, 'Sample.docx', await word('Vitamin C is an essential nutrient.'));
  const scan = await client.upload(doc.id, 'Scan.pdf', pdf());
  const ready = await client.sourcesReady(doc.id, [text, validPdf, validWord, scan], 20_000);
  assert.match(ready.sources.find((source) => source.id === text.id).preview, /Carbon enters/);
  assert.match(ready.sources.find((source) => source.id === validPdf.id).preview, /Carbon moves/);
  assert.match(ready.sources.find((source) => source.id === validWord.id).preview, /Vitamin C/);
  assert.match(ready.sources.find((source) => source.id === scan.id).error, /OCR/);
  const invalid = new FormData();
  invalid.set('file', new Blob(['x']), 'source.exe');
  assert.equal((await client.send('/documents/' + doc.id + '/files', { method: 'POST', body: invalid })).status, 400);
  const oversized = new FormData();
  oversized.set('file', new Blob([new Uint8Array(10 * 1024 * 1024 + 1)]), 'large.txt');
  assert.equal((await client.send('/documents/' + doc.id + '/files', { method: 'POST', body: oversized })).status, 413);
  assert.equal((await client.send('/documents/' + doc.id + '/sources/' + scan.id, { method: 'DELETE' })).status, 200);
  assert.equal((await client.doc(doc.id)).sources.length, 3);
  const foreign = await client.send('/documents', {
    method: 'POST',
    body: { kind: 'Exam' },
    headers: { origin: 'https://example.invalid' },
  });
  assert.equal(foreign.status, 403);
});

test('all modes are repeatable, respect source scope and save excerpts and graph paths', async () => {
  let doc = await client.create();
  const foreign = await client.create();
  const [exam, materials] = await Promise.all([
    readFile('fixtures/sample-exam.txt'),
    readFile('fixtures/teaching-notes.txt'),
  ]);
  const reference = await client.upload(doc.id, 'Teaching materials.txt', materials);
  const ignored = await client.upload(doc.id, 'Ignore this.txt', 'Ecosystems, food chains and SECRET_EXCLUDED.');
  const example = await client.upload(doc.id, 'Format sample.txt', exam);
  const note = await client.json('/documents/' + doc.id + '/notes', {
    method: 'POST',
    body: { name: 'Pasted notes', text: 'Food chains include producers and consumers. TEST_NOTE_ONLY.' },
  });
  const outside = await client.upload(foreign.id, 'Other document.txt', 'Ecosystems and SECRET_FOREIGN.');
  doc = await client.sourcesReady(doc.id, [reference, ignored, example, note]);
  assert.ok(doc.sources.every((source) => source.status === 'ready'));
  const selections = [
    { id: reference.id, role: 'both' },
    { id: example.id, role: 'format' },
    { id: note.id, role: 'content' },
  ];
  const settings = {
    ...doc.settings,
    brief: {
      ...doc.settings.brief,
      brief: 'A Year 7 exam on ecosystems, food chains, decomposers and pollination.',
      subject: 'Biology',
      totalPoints: 24,
    },
    sources: selections,
  };
  const rejected = await client.send('/documents/' + doc.id + '/jobs', {
    method: 'POST',
    key: randomUUID(),
    body: { edit: doc.edit, settings: { ...settings, sources: [{ id: outside.id, role: 'content' }] } },
  });
  assert.equal(rejected.status, 400);
  for (const rag of ['Off', 'Basic', 'Advanced', 'Graph']) {
    const runs = [];
    for (let run = 0; run < 2; run++) {
      const key = randomUUID();
      const job = await client.attempt(doc, { ...settings, rag }, key);
      assert.equal((await client.attempt(doc, { ...settings, rag }, key)).id, job.id);
      const done = await client.terminal(doc.id, job);
      assert.equal(done.stage, 'succeeded', done.error);
      assert.ok(done.versionId);
      assert.equal(done.settings.rag, rag);
      assert.ok(done.evidence.some((source) => source.use === 'format' && source.sourceId === reference.id));
      assert.ok(done.evidence.some((source) => source.use === 'notes'));
      assert.ok(done.evidence.every((source) => source.sourceId !== ignored.id && source.sourceId !== outside.id));
      assert.equal(
        done.evidence.some((source) => source.use === 'content'),
        rag !== 'Off',
      );
      if (rag === 'Graph') assert.ok(done.evidence.some((source) => source.path?.length > 1));
      doc = await client.doc(doc.id);
      const questions = doc.draft.sections.flatMap((section) => section.questions);
      assert.equal(
        questions.reduce((sum, question) => sum + question.points, 0),
        24,
      );
      assert.ok(
        questions.every((question) =>
          question.citations.every((id) => done.evidence.some((source) => source.id === id && source.use !== 'format')),
        ),
      );
      runs.push(done.evidence);
    }
    assert.deepEqual(runs[0], runs[1], rag);
  }
  const failed = await client.terminal(doc.id, await client.attempt(doc, { ...settings, rag: 'Basic', sources: [] }));
  assert.equal(failed.stage, 'failed');
  assert.match(failed.error, /No useful content excerpts/);
  const history = await client.jobList(doc.id);
  assert.equal(history.length, 9);
  const linked = history.find(job => job.versionId);
  assert.equal((await client.send('/audit/' + linked.id, { method: 'DELETE' })).status, 409);
  assert.equal((await client.send('/audit/' + failed.id, { method: 'DELETE' })).status, 204);
  assert.equal((await client.jobList(doc.id)).length, 8);
  assert.doesNotMatch(output, /TEST_NOTE_ONLY|SECRET_EXCLUDED|SECRET_FOREIGN/);
});

test('an exam marked as content supplies format hints instead of question evidence', async () => {
  let doc = await client.create();
  const exam = await client.upload(
    doc.id,
    'Geographie_Klausur_Klasse_5.txt',
    'Klassenarbeit Geographie\nAufgabe 1: Welcher Kontinent ist der flächenmäßig größte der Erde?\n' +
      'Aufgabe 2: Berechne die Entfernung aus dem Kartenmaßstab.\nLösungsblatt\nAsien ist der größte Kontinent.',
  );
  doc = await client.sourcesReady(doc.id, [exam]);
  const settings = {
    ...doc.settings,
    rag: 'Advanced',
    sources: [{ id: exam.id, role: 'content' }],
    brief: {
      ...doc.settings.brief,
      brief: 'Create a geography assessment. Gesamtpunktzahl: 30 Punkte. Zeitansatz: 45 Minuten.',
      subject: 'Geography',
    },
  };
  const done = await client.terminal(doc.id, await client.attempt(doc, settings));
  assert.equal(done.stage, 'succeeded', done.error);
  assert.ok(done.evidence.some((item) => item.sourceId === exam.id && item.use === 'format'));
  assert.ok(done.evidence.every((item) => item.sourceId !== exam.id || item.use === 'format'));
  assert.match(done.warnings.join(' '), /used for format only/);
  assert.equal(done.settings.brief.totalPoints, 30);
  assert.equal(done.settings.brief.duration, 45);
});

test('preserves concurrent edits, restores immutable revisions, previews replacements and isolates exports', async () => {
  let doc = await client.create();
  const settings = {
    ...doc.settings,
    brief: { ...doc.settings.brief, brief: 'Ökosysteme und Nahrungsketten', language: 'de', totalPoints: 20 },
  };
  const done = await client.terminal(doc.id, await client.attempt(doc, settings));
  assert.equal(done.stage, 'succeeded', done.error);
  doc = await client.doc(doc.id);
  assert.match(doc.draft.title, /Ökosysteme/);
  const old = doc.draft.sections[0].questions[0];
  const candidate = await client.terminal(doc.id, await client.attempt(doc, { ...settings, questionId: old.id }));
  assert.equal(candidate.stage, 'succeeded', candidate.error);
  assert.notEqual(candidate.preview.id, old.id);
  assert.equal(candidate.preview.points, old.points);
  assert.equal((await client.doc(doc.id)).draft.sections[0].questions[0].id, old.id);
  const active = await client.attempt(doc, settings);
  const edited = structuredClone(doc.draft);
  edited.teacherNotes = 'TEACHER_PRIVATE_MARKER';
  edited.sections[0].questions[0].answer = 'TEACHER_ANSWER_MARKER';
  edited.sections[0].questions[0].rubric = 'TEACHER_RUBRIC_MARKER';
  doc = await client.update(doc, { draft: edited });
  const race = await client.terminal(doc.id, active);
  assert.ok(race.versionId);
  assert.match(race.warnings.join(' '), /Teacher edits were kept/);
  assert.equal((await client.doc(doc.id)).draft.teacherNotes, 'TEACHER_PRIVATE_MARKER');
  const url = '/documents/' + doc.id;
  for (const format of ['docx', 'print']) {
    const exported = {};
    for (const copy of ['student', 'teacher']) {
      const response = await client.send(url + '/export?copy=' + copy + '&format=' + format);
      assert.equal(response.status, 200);
      exported[copy] =
        format === 'print'
          ? await response.text()
          : Object.values(await readZip(Buffer.from(await response.arrayBuffer()))).join('\n');
    }
    assert.match(exported.student, /Schülerfassung/);
    assert.doesNotMatch(exported.student, /TEACHER_(PRIVATE|ANSWER|RUBRIC)_MARKER|Lehrkraftfassung/);
    assert.match(exported.teacher, /TEACHER_PRIVATE_MARKER/);
    assert.match(exported.teacher, /TEACHER_ANSWER_MARKER/);
    assert.match(exported.teacher, /TEACHER_RUBRIC_MARKER/);
  }
  const ready = await client.json(url + '/versions', {
    method: 'POST',
    body: { edit: doc.edit, kind: 'Ready', acceptWarnings: true },
  });
  assert.equal(ready.kind, 'Ready');
  doc = await client.doc(doc.id);
  const restored = await client.json(url + '/versions/' + done.versionId + '/restore', {
    method: 'POST',
    body: { edit: doc.edit },
  });
  assert.equal(restored.ready, false);
  assert.notEqual(restored.draft.teacherNotes, 'TEACHER_PRIVATE_MARKER');
  const versions = await client.json(url + '/versions');
  assert.deepEqual(
    versions.map((version) => version.kind),
    ['Restored', 'Ready', 'AI', 'AI'],
  );
  assert.equal(versions[1].draft.teacherNotes, 'TEACHER_PRIVATE_MARKER');
});

test('persists the active job across API restart without replaying an interrupted model call', async () => {
  const doc = await client.create();
  const job = await client.attempt(doc, { ...doc.settings, brief: { ...doc.settings.brief, brief: 'A plants exam.' } });
  await until(async () =>
    (await client.jobList(doc.id)).some((row) => row.id === job.id && row.stage === 'generating'),
  );
  await stop();
  await start();
  const recovered = await client.terminal(doc.id, job);
  assert.equal(recovered.stage, 'failed');
  assert.match(recovered.error, /interrupted/);
  assert.equal((await client.doc(doc.id)).draft, null);
});

test('classroom planning scopes lessons, prefills documents and preserves drafts when filing', async () => {
  const makeClass = (title, grade) =>
    client.json('/classes', {
      method: 'POST',
      body: { title, subject: 'Biology', grade, description: 'Class plan.', schoolYear: '2026–27', language: 'de' },
    });
  const [year5, year8] = await Promise.all([makeClass('Biology 5A', 'Grade 5'), makeClass('Biology 8B', 'Grade 8')]);
  const path = '/classes/' + year5.id;
  const lesson = await client.json(path + '/lessons', {
    method: 'POST',
    body: {
      title: 'Plant cells',
      description: 'Compare the two diagrams.',
      goals: 'Identify the cell wall.',
      date: '2026-11-18',
    },
  });
  const oldDocument = await client.create();
  assert.equal(oldDocument.context, null);
  const invalid = await client.send('/documents', {
    method: 'POST',
    body: { kind: 'Quiz', context: { classId: year8.id, lessonId: lesson.id } },
  });
  assert.equal(invalid.status, 404);
  const created = await client.json('/documents', {
    method: 'POST',
    body: { kind: 'Quiz', context: { classId: year5.id, lessonId: lesson.id } },
  });
  assert.equal(created.context.lessonTitle, 'Plant cells');
  assert.equal(created.settings.brief.grade, 'Grade 5');
  assert.equal(created.settings.brief.subject, 'Biology');
  assert.equal(created.settings.brief.language, 'de');
  assert.match(created.settings.brief.brief, /Identify the cell wall/);
  const edit = await client.update(created, {
    settings: { ...created.settings, brief: { ...created.settings.brief, brief: 'Keep this custom brief.' } },
  });
  const file = '/documents/' + created.id + '/location';
  const stale = await client.send(file, {
    method: 'PATCH',
    body: { edit: created.edit, context: { classId: null, lessonId: null } },
  });
  assert.equal(stale.status, 409);
  const moved = await client.json(file, {
    method: 'PATCH',
    body: { edit: edit.edit, context: { classId: year8.id, lessonId: null } },
  });
  assert.equal(moved.context.classId, year8.id);
  assert.equal(moved.settings.brief.brief, 'Keep this custom brief.');
  assert.equal((await client.json(path)).documents.length, 0);
  assert.equal((await client.json('/classes/' + year8.id)).documents[0].id, moved.id);
  await client.json(path + '/status', { method: 'PATCH', body: { archived: true } });
  const archived = await client.send(path + '/lessons', { method: 'POST', body: { title: 'Next lesson' } });
  assert.equal(archived.status, 400);
  assert.equal((await client.json(path)).lessons[0].id, lesson.id);
  await client.json(path + '/status', { method: 'PATCH', body: { archived: false } });
  assert.equal((await client.json(path)).classroom.archived, false);
});

test('generation uses the filed classroom subject when the plan subject is blank', async () => {
  const classroom = await client.json('/classes', {
    method: 'POST',
    body: { title: 'Geography 11', subject: 'Geography', grade: '11' },
  });
  const unfiled = await client.create();
  const filed = await client.json('/documents/' + unfiled.id + '/location', {
    method: 'PATCH',
    body: { edit: unfiled.edit, context: { classId: classroom.id, lessonId: null } },
  });
  assert.equal(filed.settings.brief.subject, '');
  const settings = {
    ...filed.settings,
    rag: 'Off',
    brief: { ...filed.settings.brief, brief: 'Assess students on landforms.' },
  };
  const done = await client.terminal(filed.id, await client.attempt(filed, settings));
  assert.equal(done.stage, 'succeeded', done.error);
  assert.equal(done.settings.brief.subject, 'Geography');
  const generated = await client.doc(filed.id);
  assert.equal(generated.settings.brief.subject, 'Geography');

  const override = { ...generated.settings, brief: { ...generated.settings.brief, subject: 'Earth science' } };
  const next = await client.terminal(filed.id, await client.attempt(generated, override));
  assert.equal(next.stage, 'succeeded', next.error);
  assert.equal(next.settings.brief.subject, 'Earth science');
});

test('class topics and named library files set the scope and exact sources of a new document', async () => {
  const classroom = await client.json('/classes', {
    method: 'POST',
    body: { title: 'Geography 5', subject: 'Geography', grade: '5', language: 'de' },
  });
  const path = '/classes/' + classroom.id;
  const topic = (title) => client.json(path + '/topics', { method: 'POST', body: { title } });
  const [weather, maps, europe] = [await topic('Wetter'), await topic('Kartenlesen'), await topic('Europa')];
  await client.json(path + '/topics/' + weather.id, { method: 'PATCH', body: { title: 'Wetter und Klima' } });
  const reordered = await client.json(path + '/topics/' + maps.id + '/move', {
    method: 'POST',
    body: { direction: 'up' },
  });
  assert.deepEqual(
    reordered.map((item) => item.id),
    [maps.id, weather.id, europe.id],
  );

  const upload = (name, topics, text) => {
    const body = new FormData();
    body.set('file', new Blob([pdf(text)]), 'scan.pdf');
    body.set('name', name);
    body.set('topicIds', topics.join(','));
    return client.json(path + '/library/files', { method: 'POST', body });
  };
  const weatherPdf = await upload(
    'Wetter – Grundlagen',
    [weather.id],
    'Weather describes short-term atmospheric conditions.',
  );
  const mapsPdf = await upload(
    'Karten und Europa',
    [maps.id, europe.id],
    'Map scales relate distances on a map to real distance.',
  );
  const formatPdf = await upload('Klausurvorlage', [], 'Assessment layout with space for student answers.');
  const library = await until(async () => {
    const result = await client.json(path + '/library');
    return result.materials.length === 3 && result.materials.every((item) => item.status === 'ready') && result;
  });
  assert.deepEqual(library.materials.find((item) => item.id === weatherPdf.id).topicIds, [weather.id]);
  await client.json(path + '/library/materials/' + weatherPdf.id, {
    method: 'PATCH',
    body: { name: 'Wetter – Grundlagen', topicIds: [weather.id, europe.id] },
  });
  const create = (selection) => ({
    method: 'POST',
    body: { kind: 'Exam', context: { classId: classroom.id, lessonId: null }, selection },
  });
  assert.equal(
    (
      await client.send(
        '/documents',
        create({ topics: [weather.id], materials: [{ id: mapsPdf.id, role: 'content' }] }),
      )
    ).status,
    400,
  );
  const unrelated = create({ topics: [weather.id], materials: [{ id: formatPdf.id, role: 'content' }] });
  assert.equal((await client.send('/documents', unrelated)).status, 400);
  assert.deepEqual((await client.json(path)).documents, []);
  const document = await client.json(
    '/documents',
    create({
      topics: [weather.id, maps.id],
      materials: [
        { id: weatherPdf.id, role: 'content' },
        { id: formatPdf.id, role: 'format' },
      ],
    }),
  );
  assert.equal(document.settings.brief.topics, 'Kartenlesen, Wetter und Klima');
  assert.equal(document.settings.rag, 'Basic');
  assert.deepEqual(
    document.sources.map((item) => item.name),
    ['Wetter – Grundlagen', 'Klausurvorlage'],
  );
  assert.deepEqual(document.settings.sources, [
    { id: document.sources[0].id, role: 'content' },
    { id: document.sources[1].id, role: 'format' },
  ]);
  const all = await client.json(
    '/documents',
    create({
      topics: 'all',
      materials: [
        { id: mapsPdf.id, role: 'content' },
        { id: formatPdf.id, role: 'content' },
      ],
    }),
  );
  assert.equal(all.settings.brief.topics, 'Kartenlesen, Wetter und Klima, Europa');
  assert.deepEqual(all.sources.map((source) => source.name).sort(), [mapsPdf.name, formatPdf.name].sort());
  assert.ok(all.sources.every((source) => source.status === 'ready' && source.chunks > 0));
  assert.equal(all.settings.sources.length, 2);
});

test('readiness, source retirement, class materials and duplication preserve teacher work', async () => {
  const classroom = await client.json('/classes', {
    method: 'POST',
    body: { title: 'Reuse 8A', subject: 'Geography', grade: '8' },
  });
  const context = { classId: classroom.id, lessonId: null };
  const original = await client.json('/documents', { method: 'POST', body: { kind: 'Exam', context } });
  const path = '/documents/' + original.id;
  const addNote = (name) =>
    client.json(path + '/notes', { method: 'POST', body: { name, text: 'Contour lines represent elevation.' } });
  const note = await addNote('Map notes');
  const { sourceLimit } = await import('../dist/api/libs/contracts/src/index.js');
  for (let index = 1; index < sourceLimit; index++) await addNote('Notes ' + index);
  assert.equal(
    (await client.send(path + '/notes', { method: 'POST', body: { name: 'Extra', text: 'An extra note.' } })).status,
    400,
  );

  const settings = {
    ...original.settings,
    brief: { ...original.settings.brief, totalPoints: 5 },
    sources: [{ id: note.id, role: 'content' }],
  };
  const question = {
    id: randomUUID(),
    prompt: 'What do contour lines show?',
    points: 1,
    lines: 2,
    answer: '',
    rubric: '',
    citations: [],
  };
  const draft = {
    title: 'Map assessment',
    instructions: '',
    teacherNotes: '',
    warnings: [],
    evidence: [],
    sections: [{ id: randomUUID(), title: 'Maps', instructions: '', questions: [question] }],
  };
  let doc = await client.json(path, { method: 'PATCH', body: { edit: original.edit, settings, draft } });
  const rejected = await client.send(path + '/versions', { method: 'POST', body: { edit: doc.edit, kind: 'Ready' } });
  assert.equal(rejected.status, 400);
  assert.deepEqual(
    (await rejected.json()).issues.map((issue) => issue.code),
    ['pointsMismatch', 'missingAnswer', 'missingScoring'],
  );
  Object.assign(question, { points: 5, answer: 'Elevation.', rubric: 'Award five points for identifying elevation.' });
  doc = await client.json(path, { method: 'PATCH', body: { edit: doc.edit, settings, draft } });
  const ready = await client.json(path + '/versions', { method: 'POST', body: { edit: doc.edit, kind: 'Ready' } });
  const library = await client.json(path + '/sources/' + note.id + '/share', { method: 'POST' });
  assert.deepEqual(
    library.map((item) => item.id),
    [note.id],
  );
  const archived = await client.json(path + '/sources/' + note.id + '/archive', {
    method: 'POST',
    body: { edit: doc.edit + 1 },
  });
  assert.equal(archived.sources.find((item) => item.id === note.id).archived, true);
  assert.deepEqual(archived.settings.sources, []);
  await addNote('Replacement');

  const copy = await client.json(path + '/duplicate', {
    method: 'POST',
    body: { edit: archived.edit, context, version: ready.id },
  });
  assert.equal(copy.ready, false);
  assert.equal(copy.context.classId, classroom.id);
  assert.equal(copy.draft.title, draft.title);
  const attached = await client.json('/documents/' + copy.id + '/materials/' + note.id, { method: 'POST' });
  assert.notEqual(attached.id, note.id);
  assert.equal(attached.materialId, note.id);
  assert.equal(attached.preview, note.preview);
  const unfiled = await client.create();
  assert.equal(
    (await client.send('/documents/' + unfiled.id + '/materials/' + note.id, { method: 'POST' })).status,
    404,
  );

  const changed = await client.json(path, {
    method: 'PATCH',
    body: { edit: archived.edit, settings: archived.settings, draft: { ...draft, title: 'Later teacher edit' } },
  });
  const restored = await client.json(path + '/versions/' + ready.id + '/restore', {
    method: 'POST',
    body: { edit: changed.edit },
  });
  assert.equal(restored.draft.title, draft.title);
  assert.deepEqual(restored.settings.sources, []);
  const versions = await client.json(path + '/versions');
  assert.deepEqual(versions.map((version) => version.versionLabel), ['1.2', '1.1', '1']);
  assert.equal(versions.find((version) => version.id === restored.restoreCheckpoint).draft.title, 'Later teacher edit');
  assert.equal(versions.find((version) => version.id === ready.id).settings.sources[0].id, note.id);
  const activity = await client.json(path + '/activity');
  assert.equal(activity.edit, restored.edit);
  assert.equal(activity.sources.find((source) => source.id === note.id).archived, true);
  assert.equal('draft' in activity, false);
});

test('reusable document types persist and existing documents retain their guidance snapshot', async () => {
  const input = {
    title: 'Erwartungshorizont',
    guidance: 'Give exact solutions and points for each task.',
    audience: 'teacher',
  };
  const type = await client.json('/document-types', { method: 'POST', body: input });
  assert.equal((await client.send('/document-types', { method: 'POST', body: input })).status, 409);
  const { id, edit, title, guidance, audience } = type;
  let doc = await client.create();
  doc = await client.update(doc, {
    settings: {
      ...doc.settings,
      brief: {
        ...doc.settings.brief,
        kind: 'Custom',
        documentType: { id, edit, title, guidance, audience },
        brief: 'Geography, grade 5.',
      },
    },
  });
  const updated = await client.json('/document-types/' + id, {
    method: 'PATCH',
    body: { ...input, guidance: 'Updated reusable guidance.', edit },
  });
  assert.equal(updated.edit, edit + 1);
  assert.equal((await client.send('/document-types/' + id, { method: 'PATCH', body: { ...input, edit } })).status, 409);
  assert.equal((await client.doc(doc.id)).settings.brief.documentType.guidance, guidance);
  await stop();
  await start();
  assert.equal((await client.json('/document-types')).find((row) => row.id === id).guidance, updated.guidance);
  await client.json('/document-types/' + id, {
    method: 'PATCH',
    body: { ...input, edit: updated.edit, archived: true },
  });
  assert.equal(
    (await client.json('/document-types')).some((row) => row.id === id),
    false,
  );
  assert.equal((await client.doc(doc.id)).settings.brief.documentType.title, title);
});

test('document-type guidance is generated from a ready source without saving the type', async () => {
  const title = 'Abitur ' + randomUUID().slice(0, 8);
  const file = new FormData();
  file.set('file', new Blob(['Die Quelle behandelt Abiturprüfungen und Bewertungsanforderungen.']), 'abitur.txt');
  const source = await client.json('/library/upload', { method: 'POST', body: file });
  await until(async () => (await client.json('/library')).find((item) => item.id === source.id)?.status === 'ready');

  const suggestion = await client.json('/document-types/guidance/suggest', {
    method: 'POST',
    body: { sourceId: source.id, title, currentGuidance: '**Keep existing requirements.**' },
  });
  assert.match(suggestion.guidance, new RegExp(title));
  assert.match(suggestion.guidance, /Keep existing requirements/);
  assert.doesNotMatch(suggestion.guidance, /\*\*/);
  assert.equal((await client.json('/document-types')).some((type) => type.title === title), false);
  const activity = await client.json('/audit?query=' + encodeURIComponent(title));
  const run = activity.items.find((item) => item.title === title && item.activityKind === 'documentTypeGuidance');
  assert.ok(run);
  assert.equal(run.stage, 'succeeded');
  assert.equal(run.documentId, undefined);
  assert.equal(run.sourceId, source.id);
  assert.equal(run.sourceName, 'abitur.txt');
  assert.equal(run.model, 'demo');
  assert.equal(typeof run.duration, 'number');
  assert.equal(typeof run.parameters.seed, 'number');
  assert.equal(run.guidance, suggestion.guidance);
  assert.equal('text' in run, false);
  assert.equal('modelRequests' in run, false);
  assert.deepEqual(await client.json('/audit/' + run.id), { id: run.id, modelRequests: [] });
  assert.equal((await client.json('/audit?query=' + encodeURIComponent(title) + '&stage=succeeded')).total, 1);
  assert.equal((await client.json('/audit?query=' + encodeURIComponent(title) + '&activityKind=documentTypeGuidance')).total, 1);
  assert.equal((await client.json('/audit?query=' + encodeURIComponent(title) + '&activityKind=assessment')).total, 0);
  const second = apiClient('http://127.0.0.1:' + port);
  await second.authenticate();
  assert.equal((await second.json('/audit?query=' + encodeURIComponent(title))).total, 0);
  assert.equal((await second.send('/audit/' + run.id)).status, 404);
  assert.equal((await second.send('/audit/' + run.id, { method: 'DELETE' })).status, 409);
  assert.equal((await client.send('/audit/' + run.id, { method: 'DELETE' })).status, 204);
  assert.equal((await client.json('/audit?query=' + encodeURIComponent(title))).total, 0);
});

test('global audit lists filtered runs with usage metadata, pagination and no source evidence', async () => {
  const document = await client.create();
  const marker = 'Global audit fixture ' + randomUUID();
  const settings = {
    ...document.settings,
    brief: {
      ...document.settings.brief,
      topics: marker,
      subject: 'History',
      grade: '7',
      brief: 'Generate an assessment for the audit listing test.',
    },
  };
  const updated = await client.update(document, { settings });
  const jobs = await Promise.all([client.attempt(updated, settings), client.attempt(updated, settings)]);
  await Promise.all(jobs.map((job) => client.terminal(document.id, job)));
  const generated = await client.doc(document.id);
  await client.update(generated, {
    settings: {
      ...generated.settings,
      brief: { ...generated.settings.brief, subject: 'Geography', grade: '10', language: 'de' },
    },
  });

  const query = new URLSearchParams({
    query: marker,
    page: '1',
    pageSize: '1',
    sort: 'created',
    direction: 'ascending',
  });
  const first = await client.json('/audit?' + query);
  assert.equal(first.total, 2);
  assert.equal(first.totals.runs, 2);
  assert.deepEqual(first.totals.reported, { input: 0, output: 0 });
  assert.equal(first.items.length, 1);
  assert.equal(first.hasMore, true);
  assert.match(first.items[0].title, /Global audit fixture/);
  assert.equal(typeof first.items[0].model, 'string');
  assert.equal(typeof first.items[0].parameters?.temperature, 'number', JSON.stringify(first.items[0]));
  assert.equal(typeof first.items[0].settings.rag, 'string');
  assert.equal(first.items[0].settings.subject, 'History');
  assert.equal(first.items[0].settings.grade, '7');
  assert.equal(first.items[0].settings.language, 'en');
  assert.deepEqual(first.items[0].reviewPasses, []);
  assert.ok(Array.isArray(first.items[0].warnings));
  assert.equal('evidence' in first.items[0], false);
  assert.equal('brief' in first.items[0].settings, false);

  query.set('page', '2');
  const second = await client.json('/audit?' + query);
  assert.equal(second.items.length, 1);
  assert.equal(second.hasMore, false);
  assert.notEqual(first.items[0].id, second.items[0].id);
  query.set('page', '50');
  const beyondEnd = await client.json('/audit?' + query);
  assert.equal(beyondEnd.total, 2);
  assert.deepEqual(beyondEnd.items, []);
  assert.equal((await client.send('/audit?stage=unknown')).status, 400);
});

test('global audit titles never fall back to the teacher prompt', async () => {
  const document = await client.create();
  const privatePrompt = 'Private audit brief ' + randomUUID();
  const settings = { ...document.settings, brief: { ...document.settings.brief, brief: privatePrompt } };
  const updated = await client.update(document, { settings });
  const job = await client.attempt(updated, settings);
  const response = await client.json('/audit?pageSize=50');
  const row = response.items.find((item) => item.id === job.id);
  assert.ok(row);
  assert.doesNotMatch(row.title, /Private audit brief/);
  assert.equal((await client.json('/audit?query=' + encodeURIComponent(privatePrompt))).total, 0);
});

test('saving a plan or draft advances the minor version and generating a new draft advances the whole version', async () => {
  const created = await client.create();
  const path = '/documents/' + created.id;
  const settings = { ...created.settings, brief: { ...created.settings.brief, brief: 'Create a geography quiz.' } };
  const draft = {
    title: 'Version numbering quiz', instructions: '', teacherNotes: '', evidence: [], warnings: [],
    sections: [{ id: randomUUID(), title: 'Maps', instructions: '', questions: [{
      id: randomUUID(), prompt: 'Name a cardinal direction.', points: 2, lines: 2, answer: 'North.',
      rubric: 'Two points for a valid direction.', citations: [],
    }] }],
  };
  let doc = await client.update(created, { settings, draft });
  const save = () => client.json(path + '/versions', { method: 'POST', body: { edit: doc.edit, kind: 'Teacher' } });
  const firstVersion = await save();
  assert.equal(firstVersion.versionLabel, '1');
  assert.equal((await save()).id, firstVersion.id);
  assert.deepEqual((await client.json(path + '/versions')).map(row => row.versionLabel), ['1']);
  const updatedSettings = { ...settings, brief: { ...settings.brief, brief: 'Create a quiz about map skills.' } };
  const savePlan = () => client.json(path, {
    method: 'PATCH',
    body: { edit: doc.edit, draft: doc.draft, settings: updatedSettings, savePlanVersion: true },
  });
  doc = await savePlan();
  assert.equal(doc.savedVersion.versionLabel, '1.1');
  assert.deepEqual(doc.savedVersion.draft, doc.draft);
  assert.equal(doc.savedVersion.settings.brief.brief, updatedSettings.brief.brief);
  doc = await savePlan();
  assert.equal(doc.savedVersion, undefined);
  draft.title = 'Updated map skills quiz';
  draft.sections[0].questions[0].prompt = 'What is the opposite of north?';
  doc = await client.update(doc, { draft });
  assert.deepEqual((await client.json(path + '/versions')).map(row => row.versionLabel), ['1.1', '1']);
  assert.equal((await save()).versionLabel, '1.2');
  const beforeReady = await client.json(path + '/versions');
  const ready = await client.json(path + '/versions', {
    method: 'POST', body: { edit: doc.edit, kind: 'Ready' },
  });
  assert.equal(ready.id, beforeReady[0].id);
  assert.equal(ready.versionLabel, '1.2');
  assert.equal(ready.kind, 'Ready');
  assert.equal((await client.json(path + '/versions')).length, beforeReady.length);
  assert.equal((await client.doc(doc.id)).ready, true);
  doc = await client.doc(doc.id);
  const generation = await client.attempt(doc, updatedSettings);
  assert.equal((await client.terminal(doc.id, generation)).stage, 'succeeded');
  const versions = await client.json(path + '/versions');
  assert.deepEqual(versions.map(row => row.versionLabel), ['2', '1.2', '1.1', '1']);
  doc = await client.doc(doc.id);
  assert.equal((await save()).id, versions[0].id);
  assert.deepEqual((await client.json(path + '/versions')).map(row => row.versionLabel), ['2', '1.2', '1.1', '1']);
  assert.equal(versions[2].draft.sections[0].questions[0].prompt, 'Name a cardinal direction.');
});
