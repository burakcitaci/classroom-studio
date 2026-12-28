import type { PaperHeader } from '../../../../libs/contracts/src';

// Read only the header so names and dates inside answers never populate the roster.
export function paperHeader(text: string): PaperHeader {
  const header = text
    .slice(0, 1600)
    .split(/^\s*(?:question|q|aufgabe|frage)\s*\d+\b/im, 1)[0]
    .split(/\r?\n/)
    .slice(0, 12)
    .join('\n')
    .replace(/\u00a0/g, ' ');
  const name = header
    .match(
      /(?:^|[ \t])(?:student(?: name)?|pupil(?: name)?|name(?: des schülers| der schülerin)?|schüler(?:in)?|vor- und nachname)[ \t]*[:=][ \t]*([^\n|;]+)/imu,
    )?.[1]
    .split(/\s+(?:exam date|date|datum|prüfungsdatum|class|klasse|kurs|student id)\s*[:=]/iu)[0]
    .replace(/[_ ]+$/g, '')
    .trim();
  const studentName =
    name && name.length <= 120 && /^[\p{L}\p{M} .,’'‒–-]+$/u.test(name) && /\p{L}/u.test(name) ? name : '';
  const date = header.match(
    /(?:^|[ \t|;])(?:exam date|date|datum|prüfungsdatum|klausurdatum)[ \t]*[:=][ \t]*(\d{4}-\d{1,2}-\d{1,2}|\d{1,2}\s*[./-]\s*\d{1,2}\s*[./-]\s*\d{4})\b/im,
  )?.[1];
  if (!date) return { studentName, examDate: null };
  const parts = date.split(/[./-]/).map(Number);
  const [year, month, day] = parts[0] > 999 ? parts : parts.reverse();
  const parsed = new Date(Date.UTC(year, month - 1, day));
  const valid = parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
  return { studentName, examDate: valid ? parsed.toISOString().slice(0, 10) : null };
}
