import type { Job } from '../../../../libs/contracts/src/index';
import { ProviderError } from '../application-error';
import { retrieve, type Passage, type RetrievalSource, type VectorIndex } from '../sources/retrieval';
import { selectSources } from '../sources/source-selection';
import { factPassages, isExamReference } from './assessment/exam-reference';
import type { FactPassage, GenerationContext } from './generation-provider';

interface SourceRequest extends Pick<GenerationContext, 'settings' | 'existing'> {
  documentId: string;
  extractExamFacts: boolean;
}

type GenerationSource = Omit<RetrievalSource, 'role'> & { archived: boolean };

export interface GenerationSourceReader {
  sources(id: string): Promise<GenerationSource[]>;
  chunks(sourceId: string): Promise<Passage[]>;
}

export async function prepareGenerationSources(
  store: GenerationSourceReader,
  index: VectorIndex,
  { documentId, settings, existing, extractExamFacts }: SourceRequest,
  audit: Pick<Job, 'warnings' | 'evidence' | 'retrievalQuery'>,
) {
  const requested = selectSources(await store.sources(documentId), settings.sources, true);
  const chunksBySource = new Map(
    await Promise.all(requested.map(async (source) => [source.id, await store.chunks(source.id)] as const)),
  );
  const chunksForSource = (id: string) => chunksBySource.get(id) ?? [];
  const sourceText = (id: string) =>
    chunksForSource(id)
      .map((chunk) => chunk.text)
      .join('\n');
  const teacherGuide = settings.brief.documentType?.audience === 'teacher';
  const examPassages: FactPassage[] = [];
  const selected = requested.map((source) => {
    if (teacherGuide) return source;
    if (
      (source.role !== 'content' && source.role !== 'both') ||
      source.type !== 'file' ||
      !isExamReference(source.name, sourceText(source.id))
    )
      return source;
    if (extractExamFacts && settings.rag !== 'Off') {
      examPassages.push(
        ...factPassages(chunksForSource(source.id)).map(({ ordinal, text }) => ({
          sourceId: source.id,
          name: source.name,
          ordinal,
          text,
        })),
      );
    } else {
      audit.warnings.push('“' + source.name + '” was recognized as an exam and used for format only.');
    }
    return { ...source, role: 'format' as const };
  });
  const formatOnly =
    selected.some((source) => source.role === 'format') &&
    !selected.some((source) => source.type === 'file' && source.role !== 'format');
  const retrievalSettings = formatOnly ? { ...settings, rag: 'Off' as const } : settings;
  if (formatOnly && settings.rag !== 'Off' && !examPassages.length) {
    audit.warnings.push(
      'Generated from the brief, format hints and any selected notes because no teaching files were selected.',
    );
  }
  const usable = selected.filter(
    (source) =>
      source.type === 'note' ||
      source.status === 'ready' ||
      (source.role !== 'content' && (retrievalSettings.rag === 'Off' || source.role === 'format') && source.chunks > 0),
  );
  if (usable.length < selected.length) {
    audit.warnings.push('Some selected sources are still processing or need attention.');
  }
  const evidence = await retrieve(index, documentId, retrievalSettings, usable, chunksForSource, existing?.prompt,
    (query) => { audit.retrievalQuery = query; });
  audit.evidence = evidence;
  if (retrievalSettings.rag !== 'Off') {
    const missing = selected.find((source) =>
      (source.role === 'content' || source.role === 'both') &&
      source.type === 'file' && source.status === 'ready' && source.chunks > 0 &&
      !examPassages.some((item) => item.sourceId === source.id) &&
      !evidence.some((item) => item.sourceId === source.id && item.use === 'content'),
    );
    if (missing) {
      throw new ProviderError(
        'No useful excerpts were found in “' + missing.name + '”. Check its indexed text or set it to Ignore.',
      );
    }
  }
  if (retrievalSettings.rag !== 'Off' && !evidence.some((item) => item.use === 'content') && !examPassages.length) {
    throw new ProviderError(
      'No useful content excerpts were found. Try different materials, choose another mode, or switch to Off.',
    );
  }
  if (selected.some((source) => source.role === 'format' || source.role === 'both') && !evidence.some((item) => item.use === 'format')) {
    audit.warnings.push('The selected format sample had no readable passages.');
  }

  const referenceText = usable
    .filter((source) => (teacherGuide && retrievalSettings.rag !== 'Off') || source.role === 'format')
    .map((source) => sourceText(source.id));
  return { evidence, examPassages, referenceText };
}
