import { fork } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { rm } from 'node:fs/promises';
import type { ExtractedText, SourceFiles } from './source-storage';

function extractFile(path: string, extension: string): Promise<ExtractedText> {
  return new Promise((resolve, reject) => {
    // Native PDF dependencies can crash a worker thread's entire host process.
    // Keep extraction in a separate, bounded process so the API stays available.
    const worker = fork(new URL('./extraction-worker.js', import.meta.url), [path, extension], {
      execArgv: ['--max-old-space-size=160'],
      stdio: ['ignore', 'ignore', 'ignore', 'ipc'],
      windowsHide: true,
    });
    const message = 'This file could not be processed within the limit. Upload a shorter text-only copy.';
    const timeout = setTimeout(() => {
      reject(new Error(message));
      worker.kill();
    }, 14_000);
    worker.once('message', (value: { result?: ExtractedText; error?: string }) => {
      clearTimeout(timeout);
      if (value.result) resolve(value.result);
      else reject(new Error(value.error ?? message));
    });
    worker.once('error', () => {
      clearTimeout(timeout);
      reject(new Error(message));
    });
    worker.once('exit', () => {
      clearTimeout(timeout);
      reject(new Error(message));
    });
  });
}

export class LocalSourceFiles implements SourceFiles {
  constructor(private readonly filePath: (id: string) => string) {}

  write(id: string, content: Buffer) {
    writeFileSync(this.filePath(id), content, { flag: 'wx' });
  }

  remove(id: string) {
    return rm(this.filePath(id), { force: true });
  }

  extract(id: string, extension: string) {
    return extractFile(this.filePath(id), extension);
  }
}
