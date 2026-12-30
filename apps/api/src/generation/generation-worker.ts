import { Injectable, type OnApplicationBootstrap, type OnModuleDestroy } from '@nestjs/common';
import { BackgroundQueue } from '../persistence/background-queue';
import { GenerationService } from './generation.service';
import { StudioStore } from '../persistence/studio-store';

@Injectable()
export class GenerationWorker implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly queue = new BackgroundQueue('Generation', () => this.store.asSystem(() => this.generation.processNext()));

  constructor(private readonly generation: GenerationService, private readonly store: StudioStore) {}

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
