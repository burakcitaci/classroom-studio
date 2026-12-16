import type { Settings } from '../../../../libs/contracts/src/index';
import { ApplicationError } from '../application-error';

export function selectSources<T extends { id: string; archived?: boolean }>(
  sources: T[],
  selection: Settings['sources'],
  includeArchived = false,
) {
  const byId = new Map(sources.map((source) => [source.id, source]));
  return selection.map(({ id, role }) => {
    const source = byId.get(id);
    if (!source || (source.archived && !includeArchived)) {
      throw new ApplicationError('invalid', 'Choose active sources from this document.');
    }
    return { ...source, role };
  });
}
