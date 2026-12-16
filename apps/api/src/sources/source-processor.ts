import { ProviderError } from '../application-error';
import type { VectorIndex } from './retrieval';
import type { ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage } from './source-storage';

export class SourceProcessor {
  constructor(
    private readonly store: SourceProcessingStorage,
    private readonly files: Pick<SourceFiles, 'extract'>,
    private readonly index: VectorIndex,
  ) {}

  async processNext(): Promise<boolean> {
    const source = await this.store.nextPending();
    if (!source) return false;
    if (source.status === 'extracting') await this.extract(source);
    else await this.indexSource(source);
    return true;
  }

  private async extract(source: PendingSource) {
    let result: ExtractedText;
    try {
      result = await this.files.extract(source.id, source.extension ?? '');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Upload a fresh copy of this file.';
      await this.store.markFailed(source.id, message, false);
      return;
    }
    await this.store.transaction(async () => {
      await this.store.saveText(source.id, result);
      await this.store.markIndexing(source.id);
    });
  }

  private async indexSource(source: PendingSource) {
    if (source.documentId) {
      const chunks = await this.store.chunks(source.id);
      try {
        await this.index.prepare(source.documentId, source.id, chunks);
      } catch (error) {
        const message = error instanceof ProviderError
          ? error.message
          : 'The index could not be built. Check Ollama and Qdrant, then retry.';
        await this.store.markFailed(source.id, message, true);
        return;
      }
    }
    await this.store.markReady(source.id);
  }
}
