import { request } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

export default async function setup() {
  const context = await request.newContext({ baseURL: 'http://127.0.0.1:4372' });
  try {
    const response = await context.post('/api/auth/register', { data: {
      fullName: 'Browser Teacher', email: 'browser-teacher@example.test', password: 'testing-password-123',
      countryCode: 'DE', federalStateCode: 'BE', schoolName: 'Herder-Gymnasium',
    } });
    if (!response.ok()) throw new Error('Browser teacher registration failed: ' + response.status() + ' ' + await response.text());
    await mkdir('test-results', { recursive: true });
    await context.storageState({ path: 'test-results/teacher-auth.json' });
  } finally {
    await context.dispose();
  }
}
