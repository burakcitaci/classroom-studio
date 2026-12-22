import { z } from 'zod';
import {
  classroomSchema,
  requiredClassFields,
  type ClassChatRequest,
  type ClassChatReply,
} from '../../../../libs/contracts/src/index';
import { ApplicationError } from '../application-error';

const fields = classroomSchema.shape;
export const classChanges = z.strictObject({
  title: fields.title.nullable(),
  subject: fields.subject.nullable(),
  grade: fields.grade.nullable(),
  schoolYear: fields.schoolYear.removeDefault().nullable(),
  description: fields.description.removeDefault().nullable(),
  language: fields.language.removeDefault().nullable(),
});

function missingFields(draft: ClassChatRequest['draft']) {
  return requiredClassFields.filter((field) => !fields[field].safeParse(draft[field]).success);
}

export class ClassChat {
  constructor(
    private readonly extract?: (input: ClassChatRequest, missing: ClassChatReply['missing']) => Promise<unknown>,
  ) {}

  async reply(input: ClassChatRequest): Promise<ClassChatReply> {
    const missing = missingFields(input.draft);
    if (input.message === input.previousMessage && isClassRequest(input.message)) {
      return { draft: input.draft, missing, demo: !this.extract };
    }
    const result = classChanges.safeParse(
      this.extract ? await this.extract(input, missing) : demoChanges(input, missing[0]),
    );
    if (!result.success) throw new ApplicationError('invalid', 'Check the class details and try again.');
    const changes = Object.fromEntries(Object.entries(result.data).filter(([, value]) => value !== null));
    const draft = { ...input.draft, ...changes };
    return { draft, missing: missingFields(draft), demo: !this.extract };
  }
}

function isClassRequest(text: string) {
  return /\b(create|make|erstelle|anlegen)\b/i.test(text);
}

function demoChanges(
  { message, followUp, draft }: ClassChatRequest,
  next: ClassChatReply['missing'][number] | undefined,
) {
  const labeled = new Map(
    Array.from(
      message.matchAll(
        /(?:^|[,;\n]\s*)(title|titel|subject|fach|grade|klasse|jahrgang|school year|schuljahr|description|beschreibung|language|sprache)\s*:\s*([^,;\n]+)/gi,
      ),
      ([, label, value]) => [label.toLowerCase(), value.trim()],
    ),
  );
  const value = (...labels: string[]) => labels.map((label) => labeled.get(label)).find(Boolean) ?? null;
  const language = value('language', 'sprache')?.toLowerCase();
  const changes = {
    title: value('title', 'titel'),
    subject: value('subject', 'fach'),
    grade: value('grade', 'klasse', 'jahrgang'),
    schoolYear: value('school year', 'schuljahr'),
    language:
      language && /^(en|english|englisch)$/.test(language)
        ? 'en'
        : language && /^(de|german|deutsch)$/.test(language)
          ? 'de'
          : null,
    description: value('description', 'beschreibung'),
  };
  if (labeled.size) return changes;
  const named = /\b(?:called|named|namens|heißt)\s+["“„]?([^,;\n".“”]+)/i.exec(message);
  const details = named ? message.slice(0, named.index) : message;
  const subject =
    /\b(math(?:s|ematics)?|mathematik|biology|biologie|geography|geografie|history|geschichte|science|physics|physik)\b/i.exec(
      details,
    )?.[1];
  const grade =
    /\b(?:grade|year|klasse|jahrgang)\s*(\d{1,2}[a-z]?)\b/i.exec(details)?.[1] ??
    /\b(\d{1,2})(?:th|st|nd|rd)[ -]grade\b/i.exec(details)?.[1];
  if (named || isClassRequest(details) || !followUp || (next === 'grade' && grade)) {
    changes.title = named?.[1]?.trim() ?? null;
    changes.subject = draft.subject ? null : (subject ?? null);
    changes.grade = draft.grade ? null : (grade ?? null);
  } else if (next && !/^(?:i (?:do not|don't) know|not sure|unknown|weiß nicht|keine ahnung)[.!?]*$/i.test(message)) {
    changes[next] = next === 'grade' ? (grade ?? message) : message;
  }
  return changes;
}
