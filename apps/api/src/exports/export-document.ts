import type { Assessment, Settings } from '../../../../libs/contracts/src/index';

export interface StudentMaterial {
  label: string;
  name: string;
  passages: string[];
  original?: { extension: string; bytes: Uint8Array };
}

interface ExportData {
  draft: Assessment | null;
  settings: Settings;
}

export interface ExportDocumentReader {
  current(id: string): Promise<ExportData>;
  materials(id: string, stimulusIds: string[], includeOriginals: boolean): Promise<StudentMaterial[]>;
  revision(id: string, version: string): Promise<ExportData>;
}

export class ExportDocument {
  constructor(private readonly documents: ExportDocumentReader) {}

  async read(id: string, version?: string, includeMaterials = false, includeOriginals = false) {
    const data = version ? await this.documents.revision(id, version) : await this.documents.current(id);
    if (!data.draft) return;
    const stimulusIds = data.settings.sources.filter(({ role }) => role === 'stimulus').map(({ id }) => id);
    const materials = includeMaterials && stimulusIds.length ? await this.documents.materials(id, stimulusIds, includeOriginals) : [];
    return { draft: data.draft, settings: data.settings, materials };
  }
}
