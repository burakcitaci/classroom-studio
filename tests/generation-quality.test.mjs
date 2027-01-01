import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import {
  generationSchema,
  initialSettings,
  readinessIssues,
  normalizeSectionHeading,
  examQualityCheck,
  renumberTaskWarning,
  warningTaskNumber,
  warningLengthLimit,
  scoringGuidance,
} from '../dist/api/libs/contracts/src/index.js';

test('structured criteria leave the teacher scoring note free', () => {
  assert.equal(scoringGuidance({ rubric: 'rubricRows', points: 6,
    rubricRows: [{ points: 6, text: 'Correct explanation.' }] }), '');
  assert.equal(scoringGuidance({ rubric: '', points: 6,
    rubricRows: [{ points: 6, text: 'Correct explanation.' }] }), '');
  assert.equal(scoringGuidance({ rubric: 'Accept equivalent explanations.', points: 6,
    rubricRows: [{ points: 6, text: 'Correct explanation.' }] }), 'Accept equivalent explanations.');
});
import { isReferenceBoilerplate, isTaskOnlyPassage, retrieve } from '../dist/api/apps/api/src/sources/retrieval.js';
import { assessmentRequirements } from '../dist/api/apps/api/src/generation/assessment/assessment-requirements.js';
import { assessmentDraftRequest } from '../dist/api/apps/api/src/generation/assessment/assessment-draft-request.js';
import {
  draftIssue,
  validateAssessment,
} from '../dist/api/apps/api/src/generation/assessment/assessment-validation.js';
import { generationParameters } from '../dist/api/apps/api/src/generation/generation-defaults.js';
import { prepareGenerationSources } from '../dist/api/apps/api/src/generation/generation-sources.js';
import { abiturTaskSlots } from '../dist/api/apps/api/src/generation/assessment/assessment-task-plan.js';
import { OllamaGenerator } from '../dist/api/apps/api/src/providers/ollama-generator.js';
import { simplifyWording } from '../dist/api/apps/api/src/generation/assessment/simpler-wording.js';

test('simpler wording preserves answers, scoring, evidence and question identity', () => {
  const original = {
    title: 'Weather',
    instructions: 'Provide a response.',
    teacherNotes: 'Private notes',
    warnings: [],
    evidence: [],
    sections: [
      {
        id: randomUUID(),
        title: 'Climate',
        instructions: '',
        questions: [
          {
            id: randomUUID(),
            prompt: 'Describe the difference between weather and climate.',
            answer: 'Weather is short term; climate is long term.',
            rubric: 'Both time scales.',
            points: 2,
            lines: 3,
            citations: [],
          },
        ],
      },
    ],
  };
  const wording = {
    instructions: 'Answer the questions.',
    sections: [
      {
        id: original.sections[0].id,
        instructions: '',
        questions: [{ id: original.sections[0].questions[0].id, prompt: 'How do weather and climate differ?' }],
      },
    ],
  };
  const adapted = simplifyWording(original, wording);
  assert.equal(original.instructions, 'Provide a response.');
  assert.deepEqual(adapted.sections[0].questions[0], {
    ...original.sections[0].questions[0],
    prompt: 'How do weather and climate differ?',
  });
  assert.equal(adapted.teacherNotes, original.teacherNotes);
  assert.throws(() => simplifyWording(original, { ...wording, sections: [] }), /wording/i);
  const wrongQuestion = structuredClone(wording);
  wrongQuestion.sections[0].questions[0].id = randomUUID();
  assert.throws(() => simplifyWording(original, wrongQuestion), /wording/i);
  const injectedAnswer = structuredClone(wording);
  injectedAnswer.sections[0].questions[0].answer = 'Changed answer';
  assert.throws(() => simplifyWording(original, injectedAnswer), /wording/i);
});

function context() {
  const settings = initialSettings('Custom');
  settings.brief.language = 'de';
  settings.brief.brief =
    'Erstelle eine abiturorientierte Übungsklausur für die gymnasiale Oberstufe auf Grundlage der angehängten PDF. Berücksichtige die Anforderungsbereiche I bis III.';
  settings.rag = 'Graph';
  return {
    settings,
    format: [],
    evidence: [
      {
        id: randomUUID(),
        sourceId: randomUUID(),
        name: 'Geography.pdf',
        ordinal: 6,
        text: 'Basaltic magma has low viscosity; gas content and viscosity influence eruption style.',
        use: 'content',
      },
    ],
  };
}

test('generation sends only sources selected for content to the model', async () => {
  const selected = { id: randomUUID(), name: 'Selected notes.txt', type: 'note', status: 'ready', chunks: 1 };
  const ignored = { id: randomUUID(), name: 'Ignored notes.txt', type: 'note', status: 'ready', chunks: 1 };
  const chunks = new Map([
    [selected.id, [{ id: randomUUID(), ordinal: 0, text: 'Selected fact about climate.' }]],
    [ignored.id, [{ id: randomUUID(), ordinal: 0, text: 'Ignored fact about climate.' }]],
  ]);
  const read = [];
  const store = {
    sources: async () => [selected, ignored],
    chunks: async (id) => { read.push(id); return chunks.get(id); },
  };
  const index = { prepare: async () => {}, search: async () => [] };
  const ctx = context();
  ctx.settings.rag = 'Off';
  ctx.settings.sources = [{ id: selected.id, role: 'content' }];
  const { evidence } = await prepareGenerationSources(
    store, index,
    { documentId: randomUUID(), settings: ctx.settings, extractExamFacts: false },
    { warnings: [], evidence: [] },
  );
  assert.deepEqual(read, [selected.id]);
  assert.deepEqual(evidence.map((item) => item.text), ['Selected fact about climate.']);
  assert.deepEqual(assessmentDraftRequest({ ...ctx, evidence }).request.evidence.map((item) => item.title), [selected.name]);
});

function completeDraft() {
  const question = (prompt) => ({
    prompt,
    answer: 'A substantive supported answer.',
    rubric: 'Five points for the explanation and evidence.',
    points: 5,
    lines: 5,
    citations: [1],
  });
  return {
    title: 'Geographie – Vulkanismus',
    instructions: 'Bearbeiten Sie alle Aufgaben. Begründen Sie Ihre Aussagen anhand der Materialien.',
    teacherNotes: 'Practice scope selected because no duration or point total was supplied.',
    warnings: [],
    sections: [
      {
        title: 'AFB I: Reproduktion',
        instructions: '',
        questions: [
          question('Beschreiben Sie die Entstehung von Magma.'),
          question('Nennen Sie Eigenschaften basaltischer Lava.'),
        ],
      },
      {
        title: 'AFB II: Analyse',
        instructions: '',
        questions: [
          question('Analysieren Sie den Zusammenhang zwischen Viskosität und Eruptionsstil.'),
          question('Vergleichen Sie die Folgen zweier Eruptionsszenarien.'),
        ],
      },
      {
        title: 'AFB III: Bewertung',
        instructions: '',
        questions: [
          question('Beurteilen Sie eine Evakuierungsstrategie anhand der gegebenen Risiken.'),
          question('Entwickeln Sie eine begründete Empfehlung für die Risikovorsorge.'),
        ],
      },
    ],
  };
}

test('rejects the reported short Abitur draft and leaked teacher instructions', () => {
  const ctx = context();
  const weak = {
    ...completeDraft(),
    instructions: ctx.settings.brief.brief,
    sections: [
      {
        title: 'Reproduktion',
        instructions: '',
        questions: ['Was ist Geomorphologie?', 'Was ist Klimageographie?', 'Was ist Bevölkerungsgeographie?'].map(
          (prompt) => ({ prompt, points: 2, lines: 2, answer: 'A definition.', rubric: 'Two points.', citations: [] }),
        ),
      },
    ],
  };
  const issue = draftIssue(weak, ctx);
  assert.match(issue, /copy the teacher brief/);
  assert.match(issue, /at least 6/);
  assert.match(issue, /AFB II/);
  assert.match(issue, /AFB III/);
  assert.throws(() => validateAssessment(weak, ctx), /teacher brief/);
  assert.equal(draftIssue(completeDraft(), ctx), undefined);
  assert.equal(validateAssessment(completeDraft(), ctx).sections.length, 3);
});

test('respects explicit smaller scope and keeps ordinary quizzes and teacher guides unaffected', () => {
  const { settings } = context();
  assert.equal(
    assessmentRequirements({ ...settings.brief, brief: 'Abitur practice: exactly 2 questions.' }).minimumQuestions,
    2,
  );
  assert.deepEqual(
    assessmentRequirements({ ...settings.brief, brief: 'Abitur practice: exactly 2 questions.' }).cognitiveAreas,
    [],
  );
  assert.equal(assessmentRequirements({ ...settings.brief, brief: 'A short geography quiz.' }), undefined);
  assert.equal(
    assessmentRequirements({ ...settings.brief, documentType: { title: 'Abitur', audience: 'teacher' } }),
    undefined,
  );
  const unsupported = completeDraft();
  unsupported.sections[1].questions.forEach((question) => {
    question.citations = [];
  });
  assert.match(draftIssue(unsupported, context()), /Ground AFB II/);
});

test('a PDF citation must match the topic of its student task when two PDFs are selected', () => {
  const ctx = context();
  const weather = randomUUID();
  const globalization = randomUUID();
  ctx.settings.sources = [{ id: weather, role: 'content' }, { id: globalization, role: 'content' }];
  ctx.evidence = [
    { id: randomUUID(), sourceId: weather, name: 'Wetter_und_Klima.pdf', ordinal: 1, text: 'Wetter beschreibt kurzfristige atmosphärische Zustände.', use: 'content' },
    { id: randomUUID(), sourceId: globalization, name: 'Globalisierung.pdf', ordinal: 63, text: 'Globalisierung verbindet internationale Lieferketten.', use: 'content' },
  ];
  const draft = completeDraft();
  const questions = draft.sections.flatMap((section) => section.questions);
  const prompts = [
    'Beschreiben Sie das Wetter.',
    'Nennen Sie ein Merkmal der Globalisierung.',
    'Analysieren Sie die Unterschiede zwischen zwei Wetterlagen.',
    'Vergleichen Sie zwei Klimatypen.',
    'Beurteilen Sie die Folgen der Globalisierung für Lieferketten.',
    'Bewerten Sie die Folgen des Klimawandels.',
  ];
  questions.forEach((question, index) => {
    question.prompt = prompts[index];
    question.citations = [index === 1 || index === 2 || index === 4 ? 2 : 1];
  });
  assert.deepEqual(assessmentDraftRequest(ctx).request.sourceCoverage, [
    { source: 'Wetter_und_Klima.pdf', citations: [1] },
    { source: 'Globalisierung.pdf', citations: [2] },
  ]);
  assert.match(draftIssue(draft, ctx), /Task 3 cites "Globalisierung.pdf" without addressing its topic/);
  questions[2].prompt = 'Analysieren Sie die Globalisierung internationaler Lieferketten.';
  assert.equal(draftIssue(draft, ctx), undefined);
  ctx.settings.inclusions = { ...ctx.settings.inclusions, citations: false };
  questions.forEach((question) => { question.citations = []; });
  assert.equal(draftIssue(draft, ctx), undefined);
});

test('rejects a chemistry exam title for a geography plan and accepts geography tasks that mention chemistry', () => {
  const ctx = context();
  ctx.settings.brief.subject = 'Geografie';
  const draft = completeDraft();
  assert.throws(
    () => validateAssessment({ ...draft, title: 'Abitur Chemie – Reaktionsgleichungen' }, ctx),
    /different subject.*Geografie/,
  );
  assert.throws(
    () => validateAssessment({ ...draft, title: 'Abiturorientierte Übungsklausur – Chemie' }, ctx),
    /different subject.*Geografie/,
  );
  assert.equal(
    validateAssessment({ ...draft, title: 'Geographie – Chemie vulkanischer Gase' }, ctx).sections.length,
    3,
  );
});

test('repairs a weak Abitur draft with quality feedback before accepting it', async (t) => {
  const ctx = context();
  const weak = completeDraft();
  weak.instructions = ctx.settings.brief.brief;
  weak.sections = weak.sections.slice(0, 1);
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async (_url, options) => {
    const body = JSON.parse(options.body);
    const request = JSON.parse(body.messages[1].content);
    assert.equal(request.assessmentRequirements.minimumSections, 3);
    assert.match(body.messages[0].content, /Never copy the teacher brief/);
    assert.equal(body.options.num_predict, 10000);
    if (++calls === 2) assert.match(request.feedback, /JSON schema/);
    const output =
      calls === 1
        ? weak
        : {
            ...completeDraft(),
            sections: Object.fromEntries(
              completeDraft().sections.map((section, i) => [
                'area' + (i + 1),
                {
                  ...section,
                  questions: Object.fromEntries(section.questions.map((question, j) => ['task' + (j + 1), question])),
                },
              ]),
            ),
          };
    return Response.json({ message: { content: JSON.stringify(output) } });
  });
  const response = await new OllamaGenerator('http://localhost:11434', 'test-model').generate(ctx);
  assert.equal(calls, 2);
  assert.equal(validateAssessment(response.output, ctx).sections.flatMap((section) => section.questions).length, 6);
  assert.equal(response.output.sections[0].title, 'AFB I: Reproduktion');
});

test('keeps a valid Abitur draft after removing copied student instructions in one call', async (t) => {
  const ctx = context();
  const draft = completeDraft();
  draft.instructions = ctx.settings.brief.brief;
  draft.sections[0].instructions = 'Verwenden Sie die Fachbegriffe aus dem Material.';
  const structured = {
    ...draft,
    sections: Object.fromEntries(
      draft.sections.map((section, index) => [
        'area' + (index + 1),
        {
          ...section,
          questions: Object.fromEntries(section.questions.map((question, i) => ['task' + (i + 1), question])),
        },
      ]),
    ),
  };
  const fetchMock = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ message: { content: JSON.stringify(structured) } }),
  );
  const response = await new OllamaGenerator('http://localhost:11434', 'test-model').generate(ctx);
  const valid = validateAssessment(response.output, ctx);
  assert.equal(fetchMock.mock.callCount(), 1);
  assert.equal(valid.instructions, '');
  assert.equal(valid.sections[0].instructions, draft.sections[0].instructions);
  assert.equal(valid.sections[0].questions[0].prompt, draft.sections[0].questions[0].prompt);
  assert.match(response.warnings.join(' '), /Kopierte Planungshinweise/);
});

test('Abitur task slots and output budget are explicit, without changing ordinary generation limits', () => {
  const { settings } = context();
  const schema = abiturTaskSlots(settings.brief).schema;
  assert.deepEqual(Object.keys(schema.shape.sections.shape), ['area1', 'area2', 'area3']);
  assert.deepEqual(Object.keys(schema.shape.sections.shape.area1.shape.questions.shape), ['task1', 'task2']);
  assert.equal(generationParameters(settings).numPredict, 10000);
  assert.equal(generationParameters({ ...settings, questionId: randomUUID() }).numPredict, 3000);
  assert.equal(generationParameters(initialSettings()).numPredict, 5500);
});

test('one valid question can carry the full 60-point exam budget', () => {
  const settings = initialSettings('Exam');
  settings.brief.totalPoints = 60;
  settings.brief.brief = 'Create exactly 1 question about volcanoes.';
  const ctx = { ...context(), settings };
  const draft = completeDraft();
  draft.sections = draft.sections.slice(0, 1);
  const [task] = draft.sections[0].questions;
  draft.sections[0].questions = [task];
  task.points = 0;
  task.rubricRows = [
    { text: 'Identify the process.', points: 2 },
    { text: 'Explain the cause.', points: 3 },
    { text: 'Accept a labeled diagram.', points: 1, tag: 'alternative' },
  ];
  const result = validateAssessment(draft, ctx);
  const [question] = result.sections[0].questions;
  assert.equal(question.points, 60);
  assert.deepEqual(question.rubricRows.map(row => row.points), [24, 36, 0]);
  assert.equal(task.points, 0);
});

test('projected task marks keep additive German scoring notes in sync', () => {
  const settings = initialSettings('Exam');
  settings.brief.totalPoints = 12;
  settings.brief.language = 'de';
  const output = {
    title: 'Globalisierung', instructions: '', teacherNotes: '', warnings: [],
    sections: [{ title: 'Aufgaben', instructions: '', questions: [
      { prompt: 'Erläutern Sie das Trilemma.', answer: 'Drei Ziele.',
        rubric: '1 Punkt für die Definition, 1 Punkt für die Ziele, 3 Punkte für die Kombinationen.',
        points: 5, lines: 2, citations: [] },
      { prompt: 'Bewerten Sie eine Chance.', answer: 'Eine begründete Bewertung.',
        rubric: '2 Punkte für die Nachteile, 3 Punkte für die Chance.',
        points: 5, lines: 2, citations: [] },
    ] }],
  };
  const context = { settings, evidence: [], format: [] };
  const draft = validateAssessment(output, context);
  const [first, second] = draft.sections[0].questions;
  assert.deepEqual([first.points, second.points], [6, 6]);
  assert.match(first.rubric, /4 Punkte für die Kombinationen/);
  assert.match(second.rubric, /4 Punkte für die Chance/);
  assert.deepEqual(readinessIssues(draft, settings.brief), []);
  assert.match(output.sections[0].questions[0].rubric, /3 Punkte für die Kombinationen/);

  const noBudget = structuredClone(output);
  noBudget.sections[0].questions[0].points = 6;
  const withoutTotal = validateAssessment(noBudget, {
    ...context, settings: { ...settings, brief: { ...settings.brief, totalPoints: null } },
  });
  assert.match(withoutTotal.sections[0].questions[0].rubric, /4 Punkte für die Kombinationen/);

  const conflicting = structuredClone(output);
  conflicting.sections[0].questions[0].rubricRows = [{ text: 'Correct explanation.', points: 6 }];
  assert.throws(() => validateAssessment(conflicting, context), /explicit scoring guidance points/);
});

test('generated exams preserve AFB budgets and distribute rounding remainders deterministically', () => {
  const ctx = context();
  ctx.settings.brief.totalPoints = 60;
  ctx.settings.brief.brief += ' AFB I 25%, AFB II 45%, AFB III 30%.';
  const output = completeDraft();
  const exam = validateAssessment(output, ctx);
  assert.deepEqual(exam.sections.map(section => section.questions.map(q => q.points)), [[8, 7], [14, 13], [9, 9]]);
  const invalid = structuredClone(output);
  invalid.sections[2].questions.forEach(question => { question.prompt = 'Nennen Sie Beispiele.'; });
  assert.throws(() => validateAssessment(invalid, ctx), /AFB III/);
});

test('duplicate questions reach the model correction step and still block an invalid draft', () => {
  const ctx = context();
  const draft = completeDraft();
  const [first, second] = draft.sections.flatMap(section => section.questions);
  second.prompt = first.prompt;
  assert.match(draftIssue(draft, ctx), /repeated a question/);
  assert.throws(() => validateAssessment(draft, ctx), /repeated a question/);
});

test('AFB repairs constrain the first analysis and evaluation prompts in both task layouts', () => {
  const ctx = context();
  ctx.settings.brief.totalPoints = 60;
  const finding = 'Missing substantive tasks for AFB II and AFB III.';
  for (const withMarks of [false, true]) {
    const brief = { ...ctx.settings.brief };
    if (withMarks) brief.brief += ' AFB I 25%, AFB II 45%, AFB III 30%.';
    const settings = { ...ctx.settings, brief, repairFinding: finding };
    const { taskSlots, request } = assessmentDraftRequest({ ...ctx, settings });
    const schema = taskSlots.schema.toJSONSchema();
    const groups = schema.properties.sections.properties;
    for (const [area, slot, verb] of [['II', 'area2', 'Analysieren Sie '], ['III', 'area3', 'Beurteilen Sie ']]) {
      const key = withMarks ? 'afb' + area : slot;
      const prompt = groups[key].properties.questions.properties.task1.properties.prompt;
      assert.match(verb + 'die Auswirkungen des Klimawandels.', new RegExp(prompt.pattern));
      assert.doesNotMatch('Nennen Sie die Materialien.', new RegExp(prompt.pattern));
      assert.match(request.operatorPlan[key], /task1.prompt/);
    }
    const automatic = assessmentDraftRequest({ ...ctx, settings: { ...ctx.settings, brief } }, finding);
    assert.deepEqual(automatic.request.operatorPlan, request.operatorPlan);
  }
  assert.equal(assessmentDraftRequest(ctx).request.operatorPlan, undefined);
});

test('German Abitur operators are recognized without accepting recall tasks as evaluation', () => {
  const draft = completeDraft();
  draft.sections[1].questions[0].prompt = 'Leiten Sie aus den Daten eine Ursache ab.';
  draft.sections[1].questions[1].prompt = 'Stellen Sie die beiden Regionen gegenüber.';
  draft.sections[2].questions[0].prompt = 'Wägen Sie die unterschiedlichen Interessen der Bewohner ab.';
  draft.sections[2].questions[1].prompt = 'Nennen Sie zwei Risiken.';
  assert.equal(draftIssue(draft, context()), undefined);
  draft.sections[2].questions[0].prompt = 'Beschreiben Sie das Bild.';
  assert.match(draftIssue(draft, context()), /AFB III/);
});

test('validation repair requests preserve the required AFB and point corrections', () => {
  const ctx = context();
  ctx.settings.brief.totalPoints = 60;
  const finding =
    'Missing substantive tasks for AFB II: Anwendung und Analyse. The generated points did not add up to 60.';
  const settings = { ...ctx.settings, repairFinding: finding };
  assert.equal(generationSchema.parse(settings).repairFinding, finding);
  const { request } = assessmentDraftRequest({ ...ctx, settings });
  assert.equal(request.finding, finding);
  assert.match(request.task, /validation finding/);
  assert.match(request.task, /exact total points/);
  assert.throws(() => generationSchema.parse({ ...settings, questionId: randomUUID() }));
});

test('task scoring generation requests an answer and exact criterion points', () => {
  const ctx = context();
  const existing = {
    prompt: 'Explain why basaltic magma flows readily.', answer: 'Old answer.', rubric: 'Old scoring.',
    points: 7, lines: 4, citations: [],
  };
  ctx.existing = existing;
  ctx.settings.taskEdit = 'rubric';
  ctx.settings.questionId = randomUUID();
  const { request } = assessmentDraftRequest(ctx);
  assert.equal(request.replace.points, 7);
  assert.match(request.task, /complete expected answer/);
  assert.match(request.task, /exactly the assigned task points/);
  const output = { title: 'Scoring draft', instructions: '', sections: [{ title: 'AFB I', instructions: '', questions: [{
    ...existing, answer: '', rubricRows: [{ points: 7, text: 'Explains viscosity.' }],
  }] }] };
  assert.match(draftIssue(output, ctx), /answer and scoring guidance/);
});

test('AFB prefixes are normalized once even when the model repeats them', () => {
  const title = 'AFB III: AFB III: Transfer und Bewertung – Bewertung von Vulkanlandschaften';
  assert.equal(normalizeSectionHeading(title), 'AFB III: Transfer und Bewertung – Bewertung von Vulkanlandschaften');
  assert.equal(normalizeSectionHeading('AFB II: AFB II: AFB II: Analyse'), 'AFB II: Analyse');
  assert.equal(normalizeSectionHeading('Grundwissen'), 'Grundwissen');
  const draft = completeDraft();
  const raw = {
    ...draft,
    sections: Object.fromEntries(
      draft.sections.map((section, i) => [
        'area' + (i + 1),
        {
          ...section,
          title: section.title.split(':')[0] + ': ' + section.title,
          questions: Object.fromEntries(section.questions.map((question, j) => ['task' + (j + 1), question])),
        },
      ]),
    ),
  };
  assert.equal(abiturTaskSlots(context().settings.brief).project(raw).sections[2].title, 'AFB III: Bewertung');
});

for (const rag of ['Basic', 'Advanced', 'Graph']) {
  test(rag + ' excludes publishing material even when vector search ranks it highest', async () => {
    const ctx = context();
    ctx.settings.rag = rag;
    ctx.settings.brief.topics = 'Vulkanismus';
    const source = { id: randomUUID(), name: 'Geography.pdf', type: 'file', role: 'content' };
    const texts = [
      'Vorwort\nLiebe Schülerinnen und Schüler, mit diesem Buch halten Sie eine Zusammenfassung des Abiturstoffs.',
      'Inhalt\nVulkanismus .......... 1\nKlima .......... 20\nBevölkerung .......... 40',
      'Über den Online-Code auf der Umschlaginnenseite erhalten Sie Zugang zum Training.',
      'Vulkanismus: Basaltisches Magma ist dünnflüssig. Gase können leichter entweichen.',
    ];
    const chunks = texts.map((text, ordinal) => ({ id: randomUUID(), sourceId: source.id, ordinal, text }));
    const index = {
      prepare: async () => {},
      search: async (_doc, _sources, query) => {
        assert.match(query, /^Vulkanismus/);
        return chunks.map((chunk, i) => ({ id: chunk.id, score: 1 - i / 10 }));
      },
    };
    let recordedQuery;
    const evidence = await retrieve(index, randomUUID(), ctx.settings, [source], () => chunks, '',
      (query) => { recordedQuery = query; });
    assert.match(recordedQuery, /^Vulkanismus/);
    assert.deepEqual(
      evidence.map((item) => item.text),
      [texts[3]],
    );
  });
}

for (const rag of ['Basic', 'Advanced', 'Graph']) {
  test(rag + ' reserves a topic passage from each selected PDF', async () => {
    const ctx = context();
    ctx.settings.rag = rag;
    ctx.settings.topK = 3;
    ctx.settings.brief.subject = 'Geography';
    ctx.settings.brief.topics = 'Weather';
    const weather = { id: randomUUID(), name: 'Weather_and_Climate.pdf', type: 'file', role: 'content' };
    const globalization = { id: randomUUID(), name: 'Globalisierung.pdf', type: 'file', role: 'content' };
    const passages = new Map([
      [weather.id, ['Weather describes daily atmospheric changes.', 'Climate describes long-term weather patterns.', 'Weather fronts bring rain.']],
      [globalization.id, ['Trade grows across borders.', 'Globalisierung verbindet internationale Lieferketten.']],
    ]);
    const chunks = new Map([...passages].map(([sourceId, texts]) => [sourceId, texts.map((text, ordinal) => ({
      id: randomUUID(), sourceId, ordinal, text,
    }))]));
    const rankedWeather = chunks.get(weather.id).map((chunk, index) => ({ id: chunk.id, score: 1 - index / 10 }));
    const index = { prepare: async () => {}, search: async () => rankedWeather };
    const evidence = await retrieve(index, randomUUID(), ctx.settings, [weather, globalization], (id) => chunks.get(id));
    assert.equal(evidence.length, 3);
    assert.deepEqual(new Set(evidence.map((item) => item.sourceId)), new Set([weather.id, globalization.id]));
    assert.ok(evidence.some((item) => item.text.includes('Globalisierung verbindet')));
    ctx.settings.topK = 5;
    const expanded = await retrieve(index, randomUUID(), ctx.settings, [weather, globalization], (id) => chunks.get(id));
    assert.equal(expanded.filter((item) => item.sourceId === globalization.id).length, 2);
  });
}

test('broad PDF requests cover substantive chapters without requiring embeddings; Off still excludes file content', async () => {
  const ctx = context();
  const source = { id: randomUUID(), name: 'Geography.pdf', type: 'file', role: 'both' };
  const chunks = [
    'Vorwort\nLiebe Schülerinnen und Schüler',
    ...Array.from(
      { length: 12 },
      (_, i) => 'Kapitel ' + i + ': Fachlicher Inhalt über Landschaften und natürliche Prozesse.',
    ),
  ].map((text, ordinal) => ({ id: randomUUID(), sourceId: source.id, ordinal, text }));
  const index = {
    prepare: async () => {
      throw new Error('No embeddings needed for broad source coverage.');
    },
    search: async () => [],
  };
  const evidence = await retrieve(index, randomUUID(), ctx.settings, [source], () => chunks);
  const content = evidence.filter((item) => item.use === 'content');
  assert.equal(content.length, 4);
  assert.ok(content.at(-1).ordinal > 6);
  assert.ok(evidence.every((item) => !isReferenceBoilerplate(item.text)));
  ctx.settings.rag = 'Off';
  assert.ok(
    (await retrieve(index, randomUUID(), ctx.settings, [source], () => chunks)).every((item) => item.use === 'format'),
  );
});

test('recognizes split contents fragments and keeps reference tasks available for teacher guides', async () => {
  assert.equal(
    isReferenceBoilerplate('. . . . . . . . . . . . 68\n4.3 Regionale Windsysteme . . . . . . . . . . . . 69'),
    true,
  );
  const text =
    'Vulkanlandschaft\nAufgaben\n1 Vergleichen Sie effusiven mit explosivem Vulkanismus.\n2 Erklären Sie die Entstehung eines Hotspot-Vulkans.';
  assert.equal(isTaskOnlyPassage(text), true);
  const ctx = context();
  const source = { id: randomUUID(), name: 'Workbook.pdf', type: 'file', role: 'content' };
  const chunk = { id: randomUUID(), source_id: source.id, ordinal: 3, text };
  const index = { prepare: async () => {}, search: async () => [{ id: chunk.id, score: 1 }] };
  assert.deepEqual(await retrieve(index, randomUUID(), ctx.settings, [source], () => [chunk]), []);
  ctx.settings.brief.documentType = { title: 'Marking guide', audience: 'teacher' };
  assert.equal((await retrieve(index, randomUUID(), ctx.settings, [source], () => [chunk]))[0].text, text);
});

test('generation inclusions filter optional rubric rows and map criterion citations to evidence', () => {
  const settings = initialSettings('Exam');
  settings.brief.totalPoints = 6;
  settings.inclusions = { student: false, teacher: true, alternatives: false, citations: true };
  const evidence = [{ id: randomUUID(), sourceId: randomUUID(), name: 'Maps.txt', ordinal: 0, text: 'Contour lines connect equal elevations.', use: 'content' }];
  const output = {
    title: 'Map skills',
    instructions: '',
    teacherNotes: '',
    warnings: [],
    sections: [{
      title: 'Contour lines',
      instructions: '',
      questions: [{
        prompt: 'What is a contour line?',
        points: 6,
        lines: 2,
        answer: 'A line connecting points with equal elevation.',
        rubric: '',
        rubricRows: [
          { text: 'States that elevation is equal along the line.', points: 6, citation: 1, tag: 'I' },
          { text: 'Accepts an equivalent diagram.', points: 0, tag: 'alternative' },
          { text: 'Mistakes elevation for distance.', points: 0, tag: 'misconception' },
        ],
        citations: [1],
      }],
    }],
  };
  const context = { settings, evidence, format: [] };
  const draft = validateAssessment(output, context);
  assert.deepEqual(draft.sections[0].questions[0].rubricRows, [
    { text: 'States that elevation is equal along the line.', points: 6, citation: evidence[0].id, tag: 'I' },
  ]);
  assert.equal(draft.sections[0].questions[0].answer, output.sections[0].questions[0].answer);

  settings.inclusions = { ...settings.inclusions, alternatives: true, citations: false };
  const question = validateAssessment(output, context).sections[0].questions[0];
  assert.equal(question.rubricRows.length, 3);
  assert.equal(question.rubricRows[0].citation, undefined);
  assert.deepEqual(question.citations, []);
});

test('review actions and translated warnings use the same English and German task references', () => {
  for (const prefix of ['Question ', 'Q', 'Task #', 'Teilaufgabe ', 'Frage ', 'Aufgabe ']) {
    const warning = prefix + '1: Der Schüler hat etwas übersehen.';
    const moved = renumberTaskWarning(warning, ['a', 'b'], ['b', 'a']);
    assert.equal(warningTaskNumber(moved), 2);
    assert.match(examQualityCheck(moved, 'de'), /^Teilaufgabe 2:/);
    assert.match(examQualityCheck(moved, 'en'), /^Task 2:/);
    assert.equal(warningTaskNumber(renumberTaskWarning(warning, ['a', 'b'], ['b'])), undefined);
  }
});

test('ambiguous and overlong task references cannot retarget a fix', () => {
  const multiple = 'Task 1 and Task 2: compare the rubrics.';
  assert.equal(warningTaskNumber(multiple), undefined);
  assert.equal(renumberTaskWarning(multiple, ['a', 'b'], ['b', 'a']), multiple);
  const full = 'Task 1: '.padEnd(warningLengthLimit, 'x');
  const moved = renumberTaskWarning(full, ['a'], [...Array(9).fill('b'), 'a']);
  assert.ok(moved.length <= warningLengthLimit);
  assert.equal(warningTaskNumber(moved), undefined);
});
