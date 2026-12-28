import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { apiClient, until } from '../tests/fixtures.mjs';
import { randomUUID } from 'node:crypto';
import { postgresFixture } from '../tests/postgres-fixture.mjs';

const database = await postgresFixture();

const folder = await mkdtemp(join(tmpdir(), 'studio-ollama-'));
const port = Number(process.env['STUDIO_SMOKE_PORT'] || 4373);
const client = apiClient('http://127.0.0.1:' + port);
const server = spawn(process.execPath, ['dist/api/apps/api/src/main.js'], {
  env: { ...process.env, ...database.env, STUDIO_PROVIDER: 'ollama', STUDIO_PORT: String(port), STUDIO_DATA: folder },
  stdio: 'inherit',
});
try {
  const status = await until(async () => {
    if (server.exitCode !== null) throw new Error('The local API stopped before the smoke test.');
    return client.json('/status').catch(() => null);
  });
  assert.equal(status.provider, 'ollama');
  let doc = await client.create();
  const uploaded = await client.upload(doc.id, 'Teaching notes.txt', await readFile('fixtures/teaching-notes.txt'));
  doc = await client.sourcesReady(doc.id, [uploaded], 100_000);
  assert.equal(doc.sources[0].status, 'ready', doc.sources[0].error);
  const settings = {
    ...doc.settings,
    rag: 'Basic',
    topK: 3,
    sources: [{ id: uploaded.id, role: 'content' }],
    brief: {
      ...doc.settings.brief,
      language: 'de',
      subject: 'Biologie',
      topics: 'Ökosysteme und Nahrungsketten',
      grade: 'Klasse 7',
      totalPoints: 6,
      mix: '2 kurze Fragen mit je 3 Punkten',
      brief:
        'Erstelle einen kurzen Test mit genau zwei Fragen über Nahrungsketten. Nutze die Quelle zu Klee, Kaninchen und Füchsen.',
    },
  };
  const job = await client.terminal(doc.id, await client.attempt(doc, settings), 250_000);
  assert.equal(job.stage, 'succeeded', job.error);
  assert.ok(job.versionId);
  assert.ok(job.evidence.length > 0);
  assert.ok(job.usage?.input > 0 && job.usage?.output > 0);
  doc = await client.doc(doc.id);
  const questions = doc.draft.sections.flatMap((section) => section.questions);
  assert.equal(questions.length, 2);
  assert.equal(
    questions.reduce((sum, question) => sum + question.points, 0),
    6,
  );
  assert.ok(questions.some((question) => question.citations.length));
  const post = (body) => ({ method: 'POST', key: randomUUID(), body });
  const path = '/documents/' + doc.id;
  const ready = await client.json(path + '/versions', post({ edit: doc.edit, kind: 'Ready', acceptWarnings: true }));
  const root = path + '/versions/' + ready.id + '/grading/submissions';
  const answers = questions.map((q) => ({ questionId: q.id, kind: 'text', text: q.answer }));
  const upload = new FormData();
  const text = answers.map((a, i) => 'Q' + (i + 1) + '\n' + a.text).join('\n');
  upload.append('file', new Blob([text]), 'answers.txt');
  upload.append('paperCode', 'SMOKE');
  upload.append('scale', 'null');
  const paper = await client.json(root, post(upload));
  const url = root + '/' + paper.id;
  await client.json(url + '/suggest', post({ edit: paper.edit }));
  const result = await until(
    async () => {
      const r = await client.json(url);
      return ['review', 'failed'].includes(r.state) && r;
    },
    { timeout: 510000, interval: 500 },
  );
  assert.equal(result.state, 'review');
  assert.equal(result.finalScore, null);
  assert.equal(result.decisions.length, 0);
  assert.ok(result.suggestions.length > 0);
  for (const s of result.suggestions) {
    assert.equal(s.source, 'ollama');
    if (s.points > 0) assert.ok(answers.find((a) => s.criterionId.startsWith(a.questionId)).text.includes(s.quote));
  }
  console.log(
    'Grading review ready with ' +
      result.suggestions.length +
      ' criterion suggestions and ' +
      result.issues.length +
      ' manual tasks.',
  );
  console.log(
    'Live smoke passed with ' +
      status.model +
      ', ' +
      job.evidence.length +
      ' excerpts, 2 questions, and ' +
      job.usage.input +
      ' input / ' +
      job.usage.output +
      ' output tokens.',
  );
} finally {
  if (server.exitCode === null) {
    const exit = once(server, 'exit');
    server.kill();
    await exit;
  }
  await database.close();
  await rm(folder, { recursive: true, force: true });
}
