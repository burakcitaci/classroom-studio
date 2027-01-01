import test from 'node:test';
import { additiveRubricPoints, readinessIssues, rescaleAdditiveRubric, scoringGuidance } from '../dist/api/libs/contracts/src/index.js';

test('full and partial credit follow task points without rewriting independent criteria', () => {
  const rubric = '1 Punkt: korrekte Zuordnung. 0 Punkte: falsche oder keine Zuordnung.';
  assert.equal(scoringGuidance({ points: 5, rubric }), '5 Punkte: korrekte Zuordnung. 0 Punkte: falsche oder keine Zuordnung.');
  assert.equal(scoringGuidance({ points: 10, rubric: '2 Punkte: richtig. 1 Punkt: teilweise. 0 Punkte: falsch.' }),
    '10 Punkte: richtig. 5 Punkte: teilweise. 0 Punkte: falsch.');
  assert.equal(scoringGuidance({ points: 7, rubric: '3 points: full. 2 points: good. 1 point: fair. 0 points: missing.' }),
    '7 points: full. 5 points: good. 2 points: fair. 0 points: missing.');
  assert.equal(scoringGuidance({ points: 5, rubric, rubricRows: [{ points: 5 }] }), rubric);
  for (const text of ['1 Punkt: A. 1 Punkt: B.', 'Mention 1 point: wind.', '2 points: A. 1 point: B.']) {
    assert.equal(scoringGuidance({ points: 5, rubric: text }), text);
  }
});

test('additive scoring notes match task points before grading', () => {
  const note = '1 Punkt für die Definition, 1 Punkt für die Ziele, 3 Punkte für die Kombinationen.';
  assert.equal(additiveRubricPoints(note), 5);
  assert.equal(rescaleAdditiveRubric(note, 6),
    '1 Punkt für die Definition, 1 Punkt für die Ziele, 4 Punkte für die Kombinationen.');
  assert.equal(rescaleAdditiveRubric('2 Punkte für die Nachteile, 3 Punkte für die Chance.', 6),
    '2 Punkte für die Nachteile, 4 Punkte für die Chance.');
  assert.equal(rescaleAdditiveRubric('1 Punkt für A, 1 Punkt für B, 1 Punkt für C.', 6),
    '2 Punkte für A, 2 Punkte für B, 2 Punkte für C.');
  assert.equal(rescaleAdditiveRubric('1 Punkt für A, 1 Punkt für B, 1 Punkt für C.', 2), undefined);
  assert.equal(additiveRubricPoints('3 Punkte: vollständig. 2 Punkte: teilweise. 0 Punkte: falsch.'), undefined);
  const draft = { instructions: '', sections: [{ instructions: '', questions: [{
    id: 'mismatch', prompt: 'Explain.', answer: 'An explanation.', points: 6, rubric: note, citations: [],
  }] }] };
  assert.deepEqual(readinessIssues(draft, { totalPoints: 6 }).map((issue) => issue.code), ['rubricPointsMismatch']);
  assert.deepEqual(rubric({ kind: 'Ready', settings: { brief: { totalPoints: 6 } }, draft }).issues, [1]);
});
import { pdfStream } from './fixtures.mjs';
import { extractText } from '../dist/api/apps/api/src/sources/extract-text.js';

test('typed PDF overlays follow page positions and exclude printed section transitions', async () => {
  const contents = [
    [20, 20, 'Seite 1 von 1'],
    [50, 700, 'Aufgabe 1'],
    [430, 700, '/ 5 Punkte'],
    [50, 680, 'First prompt'],
    [50, 600, 'Next section'],
    [50, 580, 'Read this.'],
    [50, 550, 'Aufgabe 2 / 4 Punkte'],
    [50, 530, 'Second prompt'],
    [50, 820, '12/27/26, 8:19 PM Weather'],
    [50, 510, 'Second answer'],
    [50, 660, 'First answer'],
    [50, 640, 'continued'],
    [50, 775, 'Private name'],
  ]
    .map(([x, y, value]) => 'BT /F1 10 Tf ' + x + ' ' + y + ' Td (' + value + ') Tj ET')
    .join('\n');
  const { text } = await extractText(pdfStream(contents), '.pdf', true);
  const questions = ['First prompt', 'Second prompt'].map((prompt, i) => ({
    prompt,
    number: i + 1,
    questionId: String(i),
  }));
  const draft = { title: 'Weather', sections: [{ title: 'Next section', instructions: 'Read this.' }] };
  assert.deepEqual(
    mapAnswers(text, questions, draft).map((a) => a.text),
    ['First answer\ncontinued', 'Second answer'],
  );
  assert.match(text, /Private name/);
});
import assert from 'node:assert/strict';
import { score, mapAnswers, validateReview, rubric } from '../dist/api/apps/api/src/grading/policy.js';
import { scaleSchema } from '../dist/api/libs/contracts/src/index.js';

test('map scales paper preserves 8/10 suggestion when teacher verifies 9/10', () => {
  const scale = [
    { label: 'A', minPercent: 90 },
    { label: 'B', minPercent: 80 },
    { label: 'C', minPercent: 60 },
    { label: 'D', minPercent: 0 },
  ];
  assert.ok(scaleSchema.safeParse(scale).success);
  assert.ok(!scaleSchema.safeParse(scale.slice(0, 3)).success);
  const question = { id: 'scale', prompt: 'Interpret', answer: '500 metres', points: 4, rubric: 'Scale' };
  const result = rubric({
    kind: 'Ready',
    settings: { brief: { totalPoints: 10 } },
    draft: {
      instructions: '',
      sections: [
        {
          instructions: '',
          questions: [
            question,
            {
              ...question,
              id: 'distance',
              points: 6,
              rubricRows: [
                { text: 'Multiply', points: 2 },
                { text: 'Alternative', points: 0, tag: 'alternative' },
                { text: 'Convert', points: 3 },
                { text: 'Units', points: 1 },
              ],
            },
          ],
        },
      ],
    },
  });
  assert.deepEqual(result.issues, []);
  const rows = result.questions.flatMap((q) => q.criteria);
  assert.equal(rows[2].id, 'distance/row/2');
  const suggestions = rows.map((r, i) => ({ criterionId: r.id, points: [4, 2, 2, 0][i] }));
  const decisions = suggestions.map((s) => ({ ...s, action: 'accept', comment: '' }));
  decisions[2].points = 3;
  assert.throws(() => validateReview(rows, { suggestions, decisions }, scale));
  decisions[2].action = 'manual';

  assert.deepEqual(validateReview(rows, { suggestions, decisions }, scale), {
    earned: 9,
    possible: 10,
    percent: 90,
    label: 'A',
  });
  assert.deepEqual(score(rows, suggestions, scale), { earned: 8, possible: 10, percent: 80, label: 'B' });
  assert.throws(() => score(rows, [...suggestions, suggestions[0]], scale));
});
test('a teacher can replace 1 with 7 without a comment', () => {
  const rows = [{ id: 'a', maxPoints: 7 }];
  const suggestions = [{ criterionId: 'a', points: 1 }];
  const decisions = [{ criterionId: 'a', points: 7, action: 'manual', comment: '' }];
  assert.equal(validateReview(rows, { suggestions, decisions }, null).earned, 7);
  decisions[0].points = 8;
  assert.throws(() => validateReview(rows, { suggestions, decisions }, null));
});

test('exact boundaries and incomplete scoring', () => {
  const scale = [
    { label: 'A', minPercent: 90 },
    { label: 'B', minPercent: 0 },
  ];
  const rows = [{ id: 'a', maxPoints: 2000 }];
  assert.equal(score(rows, [], scale), null);
  assert.deepEqual(score(rows, [{ criterionId: 'a', points: 1799 }], scale), {
    earned: 1799,
    possible: 2000,
    percent: 90,
    label: 'B',
  });
  assert.throws(() => score(rows, [{ criterionId: 'a', points: 2001 }], scale));
});
test('ambiguous answers stay unresolved', () => {
  const q = [{ number: 1, questionId: 'a', prompt: 'Why?' }];
  assert.deepEqual(mapAnswers('Aufgabe 1\nWhy?\n42', q), [{ questionId: 'a', text: '42', kind: 'text' }]);
  assert.deepEqual(mapAnswers('Q1\nA\nQ1\nB', q), []);
});

import { paperHeader } from '../dist/api/apps/api/src/grading/paper-header.js';
test('typed paper headers accept English and German dates and ignore ambiguous answer text',()=>{
  assert.deepEqual(paperHeader("Student name: Zoë D’Angelo\nExam date: 2026-04-30\nQ1\nDate: 08.12.1999"),
    {studentName:"Zoë D’Angelo",examDate:'2026-04-30'});
  assert.deepEqual(paperHeader('Name: Ali Yılmaz   Datum: 8.3.2026\nAufgabe 1\nAntwort'),
    {studentName:'Ali Yılmaz',examDate:'2026-03-08'});
  assert.deepEqual(paperHeader('12/30/26, 3:56 PM Exam\nAda Beispiel 30.12.2026\nName: Datum:\nSchülerfassung\nAufgabe 1'),
    {studentName:'Ada Beispiel',examDate:'2026-12-30'});
  assert.deepEqual(paperHeader('Name: _______ Datum: 31.02.2026\nQuestion 1\nName: In the answer'),
    {studentName:'',examDate:null});
  assert.deepEqual(paperHeader('Exam heading 30.12.2026\nName: Datum:\nQuestion 1'),
    {studentName:'',examDate:null});
});
