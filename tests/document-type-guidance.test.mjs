import assert from 'node:assert/strict';
import test from 'node:test';
import { randomUUID } from 'node:crypto';
import { DocumentTypesService } from '../dist/api/apps/api/src/document-types/document-types.service.js';

test('failed guidance generation closes the audit attempt with partial token usage', async () => {
  const sourceId = randomUUID();
  const started = [];
  const finished = [];
  const repository = {
    sourceChunks: async () => [{ id: randomUUID(), sourceId, sourceName: 'rules.pdf', ordinal: 0, text: 'Exam rules' }],
    startGuidanceRun: async (run) => { started.push(run); },
    finishGuidanceRun: async (_id, outcome) => { finished.push(outcome); },
  };
  const model = {
    defaultModel: 'local-model',
    generate: async (_title, _passages, _current, _signal, _model, _seed, onUsage) => {
      onUsage({ input: 20, output: 5 });
      throw new Error('Provider failed');
    },
  };
  const service = new DocumentTypesService(repository, model);
  await assert.rejects(service.suggestGuidance(sourceId, 'Abitur', '', undefined, 'selected-model'), /Provider failed/);
  assert.equal(started[0].model, 'selected-model');
  assert.equal(started[0].sourceName, 'rules.pdf');
  assert.deepEqual(finished[0].usage, { input: 20, output: 5 });
  assert.equal(finished[0].stage, 'failed');
  assert.equal(finished[0].error, 'Guidance generation failed.');
  assert.equal(finished[0].duration >= 0, true);
});
