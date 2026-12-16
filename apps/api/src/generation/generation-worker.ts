import { Injectable, type OnApplicationBootstrap, type OnModuleDestroy } from '@nestjs/common';
import { BackgroundQueue } from '../persistence/background-queue';
import { GenerationService } from './generation.service';

@Injectable()
export class GenerationWorker implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly queue = new BackgroundQueue('Generation', () => this.generation.processNext());

  constructor(private readonly generation: GenerationService) {}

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
