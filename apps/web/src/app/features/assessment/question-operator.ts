export type AfbLevel = 'I' | 'II' | 'III';

const operators: { level: AfbLevel; names: string[] }[] = [
  { level: 'I', names: ['benennen', 'beschreiben', 'lokalisieren', 'darstellen', 'name', 'describe', 'locate', 'present'] },
  { level: 'II', names: ['erklären', 'analysieren', 'untersuchen', 'vergleichen', 'explain', 'analyze', 'analyse', 'compare', 'investigate'] },
  { level: 'III', names: ['stellung nehmen', 'erörtern', 'beurteilen', 'bewerten', 'discuss', 'evaluate', 'assess', 'judge'] },
];

export function questionOperator(prompt: string, sectionTitle: string): { level?: AfbLevel; operator?: string } {
  const task = prompt.trim().toLocaleLowerCase();
  for (const { level, names } of operators) {
    const operator = names.find((name) => new RegExp('(?:^|[^\\p{L}])' + name + '(?=$|[^\\p{L}])', 'iu').test(task));
    if (operator) return { level, operator };
  }
  const section = sectionTitle.match(/\bAFB\s*(III|II|I)\b/i)?.[1].toUpperCase() as AfbLevel | undefined;
  return { level: section };
}
