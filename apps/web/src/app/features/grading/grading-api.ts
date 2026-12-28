import { inject, Injectable } from '@angular/core';
import { StudioApi } from '../../core/studio-api';
import type { GradingSetup, Paper, SubmissionRow, PaperSummary, MappedAnswer, NewPaper } from '../../../../../../libs/contracts/src';
@Injectable()
export class GradingApi {
  private api = inject(StudioApi);
  private root = '';
  bind(doc: string, revision: string) {
    this.root = '/documents/' + doc + '/versions/' + revision + '/grading/';
  }
  setup() {
    return this.api.request<GradingSetup>(this.root + 'setup');
  }
  list() {
    return this.api.request<SubmissionRow[]>(this.root + 'submissions');
  }
  preview(file: File) {
    const body = new FormData();
    body.append('file', file);
    return this.api.request<{ extractedText: string; candidates: MappedAnswer[] }>(this.root + 'preview', {
      method: 'POST',
      body,
    });
  }
  create(file: File, paperCode: string, scale: NewPaper['scale'], key: string) {
    const body = new FormData();
    body.append('file', file);
    body.append('paperCode', paperCode);
    body.append('scale', JSON.stringify(scale));
    return this.api.request<Paper>(this.root + 'submissions', { method: 'POST', body, key });
  }
  get(id: string) {
    return this.api.request<Paper>(this.root + 'submissions/' + id);
  }
  change(p: Paper, action: string, body: object = {}, key?: string) {
    return this.api.request<Paper | PaperSummary>(this.root + 'submissions/' + p.id + '/' + action, {
      method: action === 'review' ? 'PATCH' : 'POST',
      body: { ...body, edit: p.edit },
      key,
    });
  }
  remove(p: Paper) {
    return this.api.request<void>(this.root + 'submissions/' + p.id + '?edit=' + p.edit, { method: 'DELETE' });
  }
}
