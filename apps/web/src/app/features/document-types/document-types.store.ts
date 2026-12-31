import { Injectable, inject, signal } from '@angular/core';
import type { DocumentType, DocumentTypeInput } from '../../../../../../libs/contracts/src';
import { StudioApi } from '../../core/studio-api';
import { Notifications } from '../../core/notifications';

@Injectable({ providedIn: 'root' })
export class DocumentTypesStore {
  private readonly api = inject(StudioApi);
  private readonly notifications = inject(Notifications);
  readonly items = signal<DocumentType[]>([]);
  readonly hasLoaded = signal(false);
  readonly loading = signal(false);
  readonly loadError = signal('');
  private pending?: Promise<void>;
  load(): Promise<void> {
    if (this.pending) return this.pending;
    this.loading.set(true);
    this.loadError.set('');
    this.pending = this.api
      .request<DocumentType[]>('/document-types')
      .then((items) => {
        this.items.set(items);
        this.hasLoaded.set(true);
      })
      .catch(() => {
        const message = $localize`:@@typesLoadError:Could not load document types. Try again.`;
        this.loadError.set(message);
        this.notifications.error(message);
      })
      .finally(() => {
        this.pending = undefined;
        this.loading.set(false);
      });
    return this.pending;
  }
  async save(input: DocumentTypeInput, current?: DocumentType, archived = false): Promise<DocumentType> {
    const result = await this.api.request<DocumentType>('/document-types' + (current ? '/' + current.id : ''), {
      method: current ? 'PATCH' : 'POST',
      body: current ? { ...input, edit: current.edit, archived } : input,
    });
    // Apply the write after any refresh that might still contain the previous version.
    await this.pending;
    this.items.update((items) =>
      [...items.filter((item) => item.id !== result.id), ...(!result.archived ? [result] : [])].sort((a, b) =>
        a.title.localeCompare(b.title),
      ),
    );
    return result;
  }

  archive(type: DocumentType) {
    const { title, guidance, audience, curriculum } = type;
    return this.save({ title, guidance, audience, curriculum }, type, true);
  }
}
