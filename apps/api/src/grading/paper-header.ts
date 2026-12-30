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
  // Printed student copies can place the filled values above otherwise blank labels.
  const lines = header.split('\n');
  const labels = lines.findIndex((line) => /^\s*Name\s*:\s*Datum\s*:\s*$/iu.test(line));
  const printedHeader = labels > 1 && /^\d{1,2}[./]\d{1,2}[./]\d{2,4},?\s+\d{1,2}:\d{2}/u.test(lines[labels - 2]);
  const valuesAboveLabels = printedHeader
    ? lines[labels - 1].match(/^([\p{L}\p{M} .,’'‒–-]+?)\s+(\d{4}-\d{1,2}-\d{1,2}|\d{1,2}\s*[./-]\s*\d{1,2}\s*[./-]\s*\d{4})\s*$/u)
    : null;
  const labeledName = header
    .match(
      /(?:^|[ \t])(?:student(?: name)?|pupil(?: name)?|name(?: des schülers| der schülerin)?|schüler(?:in)?|vor- und nachname)[ \t]*[:=][ \t]*([^\n|;]+)/imu,
    )?.[1]
    ?.split(/\s+(?:exam date|date|datum|prüfungsdatum|class|klasse|kurs|student id)\s*[:=]/iu)[0]
    .replace(/[_ ]+$/g, '')
    .trim();
  const normalizedName = labeledName && /^[\p{L}\p{M} .,’'‒–-]+$/u.test(labeledName)
    ? labeledName : valuesAboveLabels?.[1]?.trim();
  const studentName =
    normalizedName && normalizedName.length <= 120 && /^[\p{L}\p{M} .,’'‒–-]+$/u.test(normalizedName) && /\p{L}/u.test(normalizedName) ? normalizedName : '';
  const date = header.match(
    /(?:^|[ \t|;])(?:exam date|date|datum|prüfungsdatum|klausurdatum)[ \t]*[:=][ \t]*(\d{4}-\d{1,2}-\d{1,2}|\d{1,2}\s*[./-]\s*\d{1,2}\s*[./-]\s*\d{4})\b/im,
  )?.[1] ?? valuesAboveLabels?.[2];
  if (!date) return { studentName, examDate: null };
  const parts = date.split(/[./-]/).map(Number);
  const [year, month, day] = parts[0] > 999 ? parts : parts.reverse();
  const parsed = new Date(Date.UTC(year, month - 1, day));
  const valid = parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
  return { studentName, examDate: valid ? parsed.toISOString().slice(0, 10) : null };
}
