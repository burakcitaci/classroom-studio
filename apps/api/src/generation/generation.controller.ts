import { Body, Controller, Delete, Get, Headers, HttpCode, Param, Post } from '@nestjs/common';
import { z } from 'zod';
import { generationSchema, uuid } from '../../../../libs/contracts/src/index';
import { check, editSchema } from '../http/validation';
import { assessmentDraftInstructions } from './assessment/assessment-draft-request';
import { GenerationRequests } from './generation-requests';
import { GenerationWorker } from './generation-worker';

const enqueueSchema = z.strictObject({ edit: editSchema, settings: generationSchema });

@Controller('documents/:id/jobs')
export class GenerationController {
  constructor(
    private readonly jobs: GenerationRequests,
    private readonly worker: GenerationWorker,
  ) {}

  @Get()
  attempts(@Param('id') id: string) {
    return this.jobs.list(id);
  }

  @Get('draft-instructions')
  draftInstructions() {
    return { instructions: assessmentDraftInstructions };
  }

  @Get(':job')
  detail(@Param('id') id: string, @Param('job') job: string) {
    return this.jobs.detail(id, job);
  }

  @Delete(':job/preview')
  @HttpCode(204)
  discardPreview(@Param('id') id: string, @Param('job') job: string) {
    return this.jobs.discardPreview(check(uuid, id), check(uuid, job));
  }

  @Post()
  @HttpCode(202)
  async enqueue(@Param('id') id: string, @Headers('idempotency-key') key: string | undefined, @Body() body: unknown) {
    const { edit, settings } = check(enqueueSchema, body);
    const job = await this.jobs.enqueue(id, check(uuid, key), edit, settings);
    this.worker.wake();
    return job;
  }
}
