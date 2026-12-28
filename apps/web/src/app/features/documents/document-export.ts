import { inject, Injectable, signal } from '@angular/core';
import type { DocumentSummary, StudioDocument } from '../../../../../../libs/contracts/src';
import { downloadJson } from '../../shared/data-table/download-json';
import { DocumentsApi } from './documents-api';
import { Notifications } from '../../core/notifications';

@Injectable()
export class DocumentExport {
  private readonly api = inject(DocumentsApi);
  private readonly notifications = inject(Notifications);
  readonly exporting = signal(false);

  async download(items: readonly DocumentSummary[]) {
    if (this.exporting() || !items.length) return;
    this.exporting.set(true);
    try {
      const documents: StudioDocument[] = [];
      for (const item of items) {
        documents.push(await this.api.get(item.id));
      }
      downloadJson('classroom-studio-documents.json', documents);
    } catch (error) {
      this.notifications.error(error instanceof Error ? error.message : $localize`:@@documentsExportFailed:Could not export the selected documents.`);
    } finally {
      this.exporting.set(false);
    }
  }
}
