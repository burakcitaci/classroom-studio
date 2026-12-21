import { z } from 'zod';
import { classroomSchema, type ClassChatRequest, type ClassChatReply } from '../../../../libs/contracts/src/index';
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
  const result = classroomSchema.safeParse(draft);
  return result.success ? [] : result.error.issues.map((issue) => issue.path[0] as keyof typeof fields);
}

export class ClassChat {
  constructor(private readonly extract?: (input: ClassChatRequest, missing: string[]) => Promise<unknown>) {}

  async reply(input: ClassChatRequest): Promise<ClassChatReply> {
    const missing = missingFields(input.draft);
    const result = classChanges.safeParse(
      this.extract ? await this.extract(input, missing) : demoChanges(input.message, missing[0], input.draft),
    );
    if (!result.success) throw new ApplicationError('invalid', 'Check the class details and try again.');
    const changes = Object.fromEntries(Object.entries(result.data).filter(([, value]) => value !== null));
    const draft = { ...input.draft, ...changes };
    return { draft, missing: missingFields(draft), demo: !this.extract };
  }
}

function demoChanges(message: string, next: string | undefined, draft: ClassChatRequest['draft']) {
  const answeringTitle =
    next === 'title' &&
    (draft.grade || draft.subject) &&
    !/^(?:title|titel|called|named|namens|heißt|grade|klasse|subject|fach)\b/i.test(message);
  const changes = {
    title: /(?:title|titel|called|named|namens|heißt)\s*:?\s*["“]?([^,;\n".“”]+)/i.exec(message)?.[1] ?? null,
    subject:
      /(?:subject|fach)\s*:\s*([^,;\n.]+)/i.exec(message)?.[1] ??
      /\b(math(?:s|ematics)?|mathematik|biology|biologie|geography|geografie|history|geschichte|science|physics|physik)\b/i.exec(
        message,
      )?.[1] ??
      null,
    grade:
      /\b(?:grade|year|klasse|jahrgang)\s*:?\s*(\d{1,2}[a-z]?)\b/i.exec(message)?.[1] ??
      /\b(\d{1,2})(?:th|st|nd|rd)[ -]grade\b/i.exec(message)?.[1] ??
      null,
    schoolYear: /\b\d{4}\/\d{2,4}\b/.exec(message)?.[0] ?? null,
    language: null,
    description: null,
  };
  if (answeringTitle)
    return { title: message, subject: null, grade: null, language: null, description: null, schoolYear: null };
  if (next && !Object.values(changes).some(Boolean) && !/\b(create|class|erstelle|klasse)\b/i.test(message))
    Object.assign(changes, { [next]: message });
  return changes;
}
