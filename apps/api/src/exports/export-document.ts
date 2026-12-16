import type { Assessment, Settings } from '../../../../libs/contracts/src/index';

interface ExportData {
  draft: Assessment | null;
  settings: Settings;
}

export interface ExportDocumentReader {
  current(id: string): Promise<ExportData>;
  revision(id: string, version: string): Promise<ExportData>;
}

export class ExportDocument {
  constructor(private readonly documents: ExportDocumentReader) {}

  async read(id: string, version?: string) {
    const data = version ? await this.documents.revision(id, version) : await this.documents.current(id);
    return data.draft ? { draft: data.draft, settings: data.settings } : undefined;
  }
}
