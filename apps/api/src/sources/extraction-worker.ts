import { readFile } from 'node:fs/promises';
import { extractText } from './extract-text';
import { MAX_UPLOAD } from './source-text';

async function run() {
  try {
    const [, , path, extension] = process.argv;
    if (!path || !extension) throw new Error('Missing extraction input.');
    const submission = path === '--submission';
    const file = submission
      ? await new Promise<Buffer>((resolve) => process.once('message', resolve))
      : await readFile(path);
    if (file.length > MAX_UPLOAD) throw new Error('Files are limited to 10 MB.');
    const result = await extractText(file, extension, submission);
    process.send?.({ result });
  } catch (error) {
    process.send?.({ error: error instanceof Error ? error.message : 'Try uploading a fresh copy.' });
  } finally {
    if (process.connected) process.disconnect?.();
  }
}

void run();
