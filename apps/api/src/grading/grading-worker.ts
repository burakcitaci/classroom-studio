import { Injectable } from '@nestjs/common';
import { BackgroundQueue } from '../persistence/background-queue';
import { GradingService } from './grading.service';
@Injectable()
export class GradingWorker {
  constructor(private service: GradingService) {}
  private queue = new BackgroundQueue('Grading', () => this.service.processNext());
  wake() {
    this.queue.wake();
  }
  onApplicationBootstrap() {
    this.wake();
  }
  onModuleDestroy() {
    this.service.stop();
    this.queue.stop();
  }
}
