import assert from 'node:assert/strict';
import test from 'node:test';
import { ESLint } from 'eslint';

test('new API policies cannot depend on concrete adapters', async () => {
  const eslint = new ESLint();
  for (const statement of [
    "import { StudioStore } from '../../persistence/studio-store';",
    "import type { Request } from 'express';",
    "export { Injectable } from '@nestjs/common';",
  ]) {
    const [policy] = await eslint.lintText(statement, { filePath: 'apps/api/src/documents/policy/new-rule.ts' });
    assert.deepEqual(policy.messages.map((message) => message.ruleId), ['no-restricted-imports'], statement);
  }
  const [adapter] = await eslint.lintText("import { StudioStore } from '../persistence/studio-store';", {
    filePath: 'apps/api/src/documents/postgres-test.ts',
  });
  assert.deepEqual(adapter.messages, []);
});
