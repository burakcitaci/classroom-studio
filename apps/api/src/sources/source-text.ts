export const MAX_UPLOAD = 10 * 1024 * 1024;
const MAX_CHUNKS = 80;
export { sourceLimit as MAX_SOURCES } from '../../../../libs/contracts/src/index';

export function normalize(text: string) {
  return text
    .normalize('NFC')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/[^\S\n]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function splitText(text: string): string[] {
  const paragraphs = normalize(text)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const chunks: string[] = [];
  for (const paragraph of paragraphs) {
    let offset = 0;
    while (offset < paragraph.length) {
      let end = Math.min(offset + 1050, paragraph.length);
      if (end < paragraph.length) {
        const breakAt = paragraph.lastIndexOf(' ', end);
        if (breakAt > offset + 800) end = breakAt;
      }
      chunks.push(paragraph.slice(offset, end).trim());
      if (chunks.length >= MAX_CHUNKS) throw new Error('Too many passages. Split the material into shorter files.');
      offset = end >= paragraph.length ? end : end - 100;
    }
  }
  return chunks;
}
