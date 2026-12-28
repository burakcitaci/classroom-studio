import { Injectable, inject } from '@angular/core';
import type {
  ClassDocumentSelection,
  ClassMaterial,
  DocumentActivity,
  DocumentContextInput,
  DocumentPage,
  Revision,
  Settings,
  Source,
  StudioDocument,
  Working,
} from '../../../../../../libs/contracts/src';
import { StudioApi } from '../../core/studio-api';

type Copy = 'student' | 'teacher';

@Injectable({ providedIn: 'root' })
export class DocumentsApi {
  private readonly api = inject(StudioApi);

  remove(id: string, updated: string) {
    return this.api.request<void>('/documents/' + encodeURIComponent(id) + '?updated=' + encodeURIComponent(updated), {
      method: 'DELETE',
    });
  }

  search(query: URLSearchParams) {
    return this.api.request<DocumentPage>('/documents/search?' + query);
  }

  get(id: string) {
    return this.api.request<StudioDocument>('/documents/' + encodeURIComponent(id));
  }

  activity(id: string) {
    return this.api.request<DocumentActivity>('/documents/' + id + '/activity');
  }

  versions(id: string) {
    return this.api.request<Revision[]>('/documents/' + id + '/versions');
  }

  sample(name: 'notes' | 'exam') {
    return this.api.request<string>('/sample/' + name);
  }

  upload(id: string, form: FormData) {
    return this.api.request<Source>('/documents/' + id + '/files', { method: 'POST', body: form });
  }

  materials(id: string) {
    return this.api.request<ClassMaterial[]>('/documents/' + id + '/materials');
  }

  attachMaterial(id: string, material: string) {
    return this.api.request<Source>('/documents/' + id + '/materials/' + material, { method: 'POST' });
  }

  preview(id: string, copy: Copy) {
    return this.api.printHtml('/documents/' + id + '/export?copy=' + copy + '&format=print');
  }

  exportUrl(id: string, copy: Copy | 'combined', format: 'docx' | 'print' | 'package', version?: Revision) {
    const query = new URLSearchParams({ copy, format });
    if (version) query.set('version', version.id);
    return '/api/documents/' + id + '/export?' + query;
  }

  saveAdaptation(documentId: string, jobId: string, edit: number) {
    return this.api.request<StudioDocument>('/documents/' + documentId + '/adaptations/' + jobId, {
      method: 'POST',
      body: { edit },
    });
  }

  create(settings: Settings, context?: DocumentContextInput, selection?: ClassDocumentSelection) {
    return this.api.request<StudioDocument>('/documents', {
      method: 'POST',
      body: { kind: settings.brief.kind, settings, context, selection },
    });
  }

  duplicate(id: string, edit: number, context: DocumentContextInput, version?: string) {
    return this.api.request<StudioDocument>('/documents/' + id + '/duplicate', {
      method: 'POST',
      body: { edit, context, version },
    });
  }

  file(id: string, edit: number, context: DocumentContextInput) {
    return this.api.request<StudioDocument>('/documents/' + id + '/location', {
      method: 'PATCH',
      body: { edit, context },
    });
  }

  save(id: string, payload: Working, savePlanVersion: boolean) {
    return this.api.request<StudioDocument & { savedVersion?: Revision }>(
      '/documents/' + id,
      { method: 'PATCH', body: savePlanVersion ? { ...payload, savePlanVersion } : payload },
    );
  }

  addNote(id: string, name: string, text: string) {
    return this.api.request<Source>('/documents/' + id + '/notes', {
      method: 'POST',
      body: { name, text },
    });
  }

  retrySource(id: string, sourceId: string) {
    return this.api.request('/documents/' + id + '/sources/' + sourceId + '/retry', { method: 'POST' });
  }

  removeSource(id: string, sourceId: string) {
    return this.api.request('/documents/' + id + '/sources/' + sourceId, { method: 'DELETE' });
  }

  shareMaterial(id: string, sourceId: string) {
    return this.api.request<ClassMaterial[]>('/documents/' + id + '/sources/' + sourceId + '/share', {
      method: 'POST',
    });
  }

  archiveSource(id: string, sourceId: string, edit: number) {
    return this.api.request<StudioDocument>('/documents/' + id + '/sources/' + sourceId + '/archive', {
      method: 'POST',
      body: { edit },
    });
  }

  renameVersion(id: string, version: Revision, name: string) {
    return this.api.request<Revision>('/documents/' + id + '/versions/' + version.id, {
      method: 'PATCH',
      body: { name, nameEdit: version.nameEdit ?? 0 },
    });
  }

  saveVersion(id: string, edit: number, kind: 'Teacher' | 'Ready', acceptWarnings: boolean) {
    return this.api.request<Revision>('/documents/' + id + '/versions', {
      method: 'POST',
      body: { edit, kind, acceptWarnings },
    });
  }

  restore(id: string, versionId: string, edit: number) {
    return this.api.request<StudioDocument>('/documents/' + id + '/versions/' + versionId + '/restore', {
      method: 'POST',
      body: { edit },
    });
  }
}
