import { Injectable, type OnApplicationBootstrap, type OnModuleDestroy } from '@nestjs/common';
import { BackgroundQueue } from '../persistence/background-queue';
import { SourceProcessor } from './source-processor';
import { StudioStore } from '../persistence/studio-store';

@Injectable()
export class SourceWorker implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly queue = new BackgroundQueue('Source processing', () => this.store.asSystem(() => this.processor.processNext()));

  constructor(private readonly processor: SourceProcessor, private readonly store: StudioStore) {}

  wake() {
    this.queue.wake();
  }

  onApplicationBootstrap() {
    this.wake();
  }

  onModuleDestroy() {
    this.queue.stop();
  }
}
