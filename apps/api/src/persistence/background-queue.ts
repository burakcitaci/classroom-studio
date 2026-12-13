import { createLogger } from '../telemetry/logger';

const logger = createLogger('classroom-studio.queue');
const retryDelays = [250, 500, 1000, 2000, 4000];

export class BackgroundQueue {
  private running = false;
  private pending = false;
  private stopped = false;
  private failures = 0;
  private retry?: ReturnType<typeof setTimeout>;

  constructor(
    private readonly name: string,
    private readonly processNext: () => Promise<boolean>,
  ) {}

  wake() {
    if (this.stopped) return;
    this.pending = true;
    if (this.running || this.retry) return;
    this.failures = 0;
    void this.drain();
  }

  stop() {
    this.stopped = true;
    clearTimeout(this.retry);
    this.retry = undefined;
  }

  private async drain() {
    this.running = true;
    try {
      do {
        this.pending = false;
        while (!this.stopped && (await this.processNext())) this.failures = 0;
      } while (!this.stopped && this.pending);
    } catch {
      if (this.stopped) return;
      const delay = retryDelays[this.failures++];
      if (delay === undefined) {
        logger.error(this.name + ' queue paused after repeated errors. Check PostgreSQL and submit work again.');
        return;
      }
      if (this.failures === 1) logger.error(this.name + ' queue encountered an error. Retrying.');
      this.retry = setTimeout(() => {
        this.retry = undefined;
        void this.drain();
      }, delay).unref();
    } finally {
      this.running = false;
    }
  }
}
