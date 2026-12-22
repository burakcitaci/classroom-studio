import { isDeepStrictEqual } from 'node:util';
import {
  readinessIssues,
  type Assessment,
  type Evidence,
  type Revision,
  type Settings,
  type StudioDocument,
  type Working,
} from '../../../../libs/contracts/src/index';
import { ApplicationError } from '../application-error';
import { selectSources } from '../sources/source-selection';

export interface DocumentChangeStore {
  transaction<T>(work: () => Promise<T>): Promise<T>;
  document(id: string, lock?: boolean): Promise<StudioDocument>;
  replaceWorking(id: string, edit: number, draft: Assessment | null, settings: Settings): Promise<boolean>;
  markReady(id: string): Promise<void>;
  markSnapshotReady(id: string, version: string): Promise<void>;
  snapshots(id: string): Promise<Revision[]>;
  latestSnapshot(id: string): Promise<Revision | undefined>;
  snapshot(id: string, version: string): Promise<Revision>;
  addSnapshot(
    id: string,
    kind: Revision['kind'],
    draft: Assessment,
    settings: Settings,
    jobId?: string,
    bump?: 'major' | 'minor',
  ): Promise<Revision>;
  findMatchingSnapshot(id: string, draft: Assessment, settings: Settings): Promise<{ id: string } | undefined>;
  updateSnapshotName(id: string, version: string, name: string, nameEdit: number): Promise<boolean>;
  previewEvidence(id: string): Promise<Evidence[]>;
}

export class DocumentChanges {
  constructor(private readonly store: DocumentChangeStore) {}

  save(id: string, working: Working): Promise<StudioDocument> {
    return this.store.transaction(async () => {
      const current = await this.store.document(id, true);
      if (current.edit !== working.edit) {
        throw new ApplicationError('conflict', 'A newer draft exists. Reload it before saving.');
      }
      selectSources(current.sources, working.settings.sources);
      if (
        JSON.stringify(working.settings) !== JSON.stringify(current.settings) ||
        JSON.stringify(working.draft) !== JSON.stringify(current.draft)
      ) {
        await this.checkEvidence(id, working.draft, current.draft);
        await this.store.replaceWorking(id, working.edit, working.draft, working.settings);
      }
      return this.store.document(id);
    });
  }

  private async checkEvidence(id: string, draft: Assessment | null, current: Assessment | null) {
    if (!draft?.evidence.length) return;
    const evidence = new Map((current?.evidence ?? []).map((item) => [item.id, item]));
    if (draft.evidence.some((item) => !evidence.has(item.id))) {
      const revisions = await this.store.snapshots(id);
      for (const revision of revisions) {
        for (const item of revision.draft.evidence) if (!evidence.has(item.id)) evidence.set(item.id, item);
      }
      for (const item of await this.store.previewEvidence(id)) {
        if (!evidence.has(item.id)) evidence.set(item.id, item);
      }
    }
    for (const item of draft.evidence) {
      const known = evidence.get(item.id);
      if (
        !known ||
        known.sourceId !== item.sourceId ||
        known.text !== item.text ||
        known.name !== item.name ||
        known.ordinal !== item.ordinal ||
        known.use !== item.use
      ) {
        throw new ApplicationError('invalid', 'Evidence must match a saved excerpt for this assessment.');
      }
    }
  }

  commit(id: string, edit: number, kind: 'Teacher' | 'Ready', acceptWarnings: boolean) {
    return this.store.transaction(async () => {
      const current = await this.store.document(id, true);
      if (current.edit !== edit) {
        throw new ApplicationError('conflict', 'A newer draft exists. Reload it before saving.');
      }
      if (!current.draft) throw new ApplicationError('invalid', 'Generate or add a draft first.');
      if (kind === 'Ready') {
        if (current.draft.warnings.length && !acceptWarnings) {
          throw new ApplicationError('invalid', 'Review and acknowledge the warnings before marking this version ready.');
        }
        const issues = readinessIssues(current.draft, current.settings.brief, current.settings.inclusions?.teacher);
        if (issues.length) {
          const message = 'Complete the draft review before marking this version ready.';
          throw new ApplicationError('invalid', message, { message, issues });
        }
      }
      const previous = await this.store.latestSnapshot(id);
      if (kind === 'Ready' && previous &&
        isDeepStrictEqual(previous.draft, current.draft) && isDeepStrictEqual(previous.settings, current.settings)) {
        await this.store.markSnapshotReady(id, previous.id);
        await this.store.markReady(id);
        return { ...previous, kind: 'Ready' as const };
      }
      const minor = previous && onlyOneQuestionChanged(previous, current.draft, current.settings);
      const revision = await this.store.addSnapshot(id, kind, current.draft, current.settings, undefined, minor ? 'minor' : 'major');
      if (kind === 'Ready') await this.store.markReady(id);
      return revision;
    });
  }

  restore(id: string, version: string, edit: number) {
    return this.store.transaction(async () => {
      const current = await this.store.document(id, true);
      if (current.edit !== edit) {
        throw new ApplicationError('conflict', 'A newer draft exists. Reload it before restoring.');
      }
      const snapshot = await this.store.snapshot(id, version);
      let checkpoint: { id: string } | undefined;
      if (current.draft) {
        checkpoint = await this.store.findMatchingSnapshot(id, current.draft, current.settings);
        if (!checkpoint) {
          checkpoint = await this.store.addSnapshot(id, 'Teacher', current.draft, current.settings);
          await this.renameVersion(
            id,
            checkpoint.id,
            current.settings.brief.language === 'de' ? 'Vor Wiederherstellung' : 'Before restore',
            0,
          );
        }
      }
      const activeSources = new Set(current.sources.filter((source) => !source.archived).map((source) => source.id));
      const settings = {
        ...snapshot.settings,
        sources: snapshot.settings.sources.filter((source) => activeSources.has(source.id)),
      };
      if (!(await this.store.replaceWorking(id, edit, snapshot.draft, settings))) {
        throw new ApplicationError('conflict', 'A newer draft exists. Reload it before restoring.');
      }
      await this.store.addSnapshot(id, 'Restored', snapshot.draft, settings, snapshot.jobId);
      return { ...(await this.store.document(id)), restoreCheckpoint: checkpoint?.id };
    });
  }

  async renameVersion(id: string, version: string, name: string, nameEdit: number) {
    await this.store.snapshot(id, version);
    if (!(await this.store.updateSnapshotName(id, version, name, nameEdit))) {
      throw new ApplicationError('conflict', 'This version name changed. Reload the history and try again.');
    }
    return this.store.snapshot(id, version);
  }
}

function onlyOneQuestionChanged(previous: Revision, current: Assessment, settings: Settings): boolean {
  const { sections: before, evidence: _oldEvidence, warnings: _oldWarnings, ...oldFields } = previous.draft;
  const { sections: after, evidence: _newEvidence, warnings: _newWarnings, ...newFields } = current;
  if (!isDeepStrictEqual(previous.settings, settings) || !isDeepStrictEqual(oldFields, newFields) ||
      before.length !== after.length) return false;
  let changes = 0;
  for (const [index, section] of before.entries()) {
    const { questions: oldQuestions, ...oldSection } = section;
    const { questions: newQuestions, ...newSection } = after[index];
    if (!isDeepStrictEqual(oldSection, newSection) || oldQuestions.length !== newQuestions.length) return false;
    for (const [position, question] of oldQuestions.entries()) {
      if (!isDeepStrictEqual(question, newQuestions[position]) && ++changes > 1) return false;
    }
  }
  return changes === 1;
}
