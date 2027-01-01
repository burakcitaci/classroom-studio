export type AfbLevel = 'I' | 'II' | 'III';

const operators: { level: AfbLevel; names: string[] }[] = [
  { level: 'I', names: ['benennen', 'benenne', 'benenn', 'nennen', 'nenne', 'nenn', 'beschreiben', 'beschreibe', 'beschreib', 'lokalisieren', 'lokalisiere', 'darstellen', 'stell(?:e|en)?\\s+[^.!?]*?dar', 'name', 'describe', 'locate', 'present'] },
  { level: 'II', names: ['erklären', 'erkläre', 'erklär', 'analysieren', 'analysiere', 'untersuchen', 'untersuche', 'vergleichen', 'vergleiche', 'explain', 'analyze', 'analyse', 'compare', 'investigate'] },
  { level: 'III', names: ['stellung nehmen', 'nehmen Sie.+?Stellung', 'nimm.+?Stellung', 'erörtern', 'erörtere', 'erörtre', 'beurteilen', 'beurteile', 'bewerten', 'bewerte', 'discuss', 'evaluate', 'assess', 'judge'] },
];

export function questionOperator(prompt: string): { level?: AfbLevel; operator?: string } {
  const task = prompt.trim().toLocaleLowerCase();
  for (const { level, names } of operators) {
    for (const name of names) {
      const match = new RegExp('(?:^|[^\\p{L}])(' + name + ')(?=$|[^\\p{L}])', 'iu').exec(task);
      if (match) return { level, operator: match[1] };
    }
  }
  return {};
}
