import type { GenerationContext } from '../generation-provider';
import type { ModelAssessment } from './assessment-output-schema';

const genericTitleWords = new Set([
  'abitur', 'arbeitsblatt', 'assessment', 'basics', 'beispiel', 'class', 'docx', 'exam',
  'example', 'geographie', 'geography', 'handout', 'klasse', 'material', 'notes', 'quelle',
  'scan', 'source', 'teaching', 'types', 'vorlage', 'worksheet',
]);

function words(value: string) {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().match(/\p{L}{5,}/gu) ?? [];
}

function titleTopics(name: string) {
  return [...new Set(words(name.replace(/\.[^.]+$/, '').replace(/[_-]/g, ' ')))]
    .filter((word) => !genericTitleWords.has(word) && word !== 'und');
}

function addressesTopic(prompt: string, topics: string[]) {
  if (!topics.length) return true;
  const promptWords = words(prompt);
  return topics.some((topic) => promptWords.some((word) =>
    word.startsWith(topic.slice(0, Math.min(6, topic.length))),
  ));
}

export function sourceCoverageIssues(output: ModelAssessment, context: GenerationContext) {
  if (context.existing || context.settings.brief.documentType?.audience === 'teacher') return [];
  const selected = context.settings.sources
    .filter((source) => source.role === 'content' || source.role === 'both')
    .map((source) => context.evidence.flatMap((item, index) =>
      item.sourceId === source.id && item.use === 'content' ? [{ ...item, citation: index + 1 }] : [],
    ))
    .filter((excerpts) => excerpts.length);
  if (selected.length < 2) return [];
  const questions = output.sections.flatMap((section) => section.questions);
  const requireCitations = context.settings.inclusions?.citations !== false;
  const issues: string[] = [];
  for (const excerpts of selected) {
    const name = excerpts[0].name;
    const topics = titleTopics(name);
    const cited = questions.flatMap((question, index) =>
      question.citations.some((citation) => excerpts.some((excerpt) => excerpt.citation === citation))
        ? [{ question, number: index + 1 }]
        : [],
    );
    const relevant = requireCitations ? cited : questions.map((question) => ({ question }));
    const addressed = relevant.some(({ question }) => addressesTopic(question.prompt, topics));
    if (!addressed) {
      issues.push(
        'Use "' + name + '" in a substantive student task' +
        (topics.length ? ' about ' + topics.join(' or ') : '') +
        (requireCitations ? '. Cite a supporting excerpt from this source in that task.' : '.'),
      );
    }
    for (const { question, number } of requireCitations ? cited : []) {
      if (!addressesTopic(question.prompt, topics)) {
        issues.push(
          'Task ' + number + ' cites "' + name + '" without addressing its topic. ' +
          'Rewrite the student task to use that source, or remove the unrelated citation.',
        );
      }
    }
  }
  return issues;
}
