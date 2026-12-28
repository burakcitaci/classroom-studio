import type { Revision, SubmissionRow } from '../../../../../../libs/contracts/src';

export function approvedVersions(revisions: readonly Revision[]) {
  return revisions.filter(revision => revision.kind === 'Ready').sort((a, b) => b.number - a.number);
}

export function finalizedScores(papers: readonly SubmissionRow[]) {
  return papers.flatMap(paper => {
    const score = paper.finalScore;
    if (paper.state !== 'finalized' || !score) return [];
    if (!Number.isFinite(score.possible) || score.possible <= 0 || !Number.isFinite(score.percent)) return [];
    return score.earned >= 0 && score.earned <= score.possible ? [score] : [];
  });
}
