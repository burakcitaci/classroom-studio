import { Injectable, inject } from '@angular/core';
import type { Generation, Job } from '../../../../../../libs/contracts/src';
import { ApiError, StudioApi } from '../../core/studio-api';

@Injectable({ providedIn: 'root' })
export class GenerationApi {
  private readonly api = inject(StudioApi);

  status() {
    return this.api.request<{ provider: 'demo' | 'ollama'; geminiReview?: boolean; geminiModel?: string }>('/status');
  }

  models() {
    return this.api.request<string[]>('/models');
  }

  connectGemini(model: string, key: string) {
    return this.api.request<{ geminiModel?: string; geminiReview: boolean }>('/models/gemini', {
      method: 'POST',
      body: { model, key },
    });
  }

  instructions(id: string) {
    return this.api.request<{ instructions: string }>('/documents/' + id + '/jobs/draft-instructions');
  }

  job(id: string, jobId: string) {
    return this.api.request<Job>('/documents/' + id + '/jobs/' + jobId);
  }

  discardPreview(id: string, jobId: string) {
    return this.api.request<void>('/documents/' + id + '/jobs/' + jobId + '/preview', { method: 'DELETE' });
  }

  async submit(id: string, settings: Generation, edit: number) {
    // A lost response can follow a committed job. Retry only the same submitted edit.
    const payload = { settings, edit };
    const signature = JSON.stringify(payload);
    const sessionKey = 'studio-attempt-' + id;
    const pending = JSON.parse(sessionStorage.getItem(sessionKey) ?? 'null') as {
      signature: string;
      key: string;
    } | null;
    const key = pending?.signature === signature ? pending.key : crypto.randomUUID();
    sessionStorage.setItem(sessionKey, JSON.stringify({ signature, key }));
    try {
      const job = await this.api.request<Job>('/documents/' + id + '/jobs', { method: 'POST', key, body: payload });
      sessionStorage.removeItem(sessionKey);
      return job;
    } catch (error) {
      if (error instanceof ApiError && error.status >= 400 && error.status < 500) sessionStorage.removeItem(sessionKey);
      throw error;
    }
  }
}
