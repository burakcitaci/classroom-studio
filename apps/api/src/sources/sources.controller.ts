import { Body, Controller, Delete, Get, Param, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { z } from 'zod';
import { check, editSchema } from '../http/validation';
import { MAX_UPLOAD } from './source-text';
import { SourceWorker } from './source-worker';
import { SourcesService } from './sources.service';

const noteSchema = z.strictObject({
  name: z.string().trim().min(1).max(120),
  text: z.string().trim().min(1).max(9000),
});

@Controller('documents/:id')
export class SourcesController {
  constructor(
    private readonly sources: SourcesService,
    private readonly worker: SourceWorker,
  ) {}

  @Get('materials')
  materials(@Param('id') id: string) {
    return this.sources.materials(id);
  }

  @Post('materials/:source')
  attachMaterial(@Param('id') id: string, @Param('source') source: string) {
    return this.sources.attachMaterial(id, source);
  }

  @Post('sources/:source/share')
  shareMaterial(@Param('id') id: string, @Param('source') source: string) {
    return this.sources.shareMaterial(id, source);
  }

  @Post('files')
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: MAX_UPLOAD, files: 1, fields: 0, parts: 2 } }))
  async file(@Param('id') id: string, @UploadedFile() file?: Express.Multer.File) {
    const upload = file && { name: file.originalname, size: file.size, content: file.buffer };
    const source = await this.sources.addFile(id, upload);
    this.worker.wake();
    return source;
  }

  @Post('notes')
  note(@Param('id') id: string, @Body() body: unknown) {
    const { name, text } = check(noteSchema, body);
    return this.sources.addNote(id, name, text);
  }

  @Post('sources/:source/retry')
  async retry(@Param('id') id: string, @Param('source') source: string) {
    const queued = await this.sources.retry(id, source);
    this.worker.wake();
    return queued;
  }

  @Post('sources/:source/archive')
  archive(@Param('id') id: string, @Param('source') source: string, @Body() body: unknown) {
    return this.sources.archive(id, source, check(z.strictObject({ edit: editSchema }), body).edit);
  }

  @Delete('sources/:source')
  remove(@Param('id') id: string, @Param('source') source: string) {
    return this.sources.remove(id, source);
  }
}
