import { Body, Controller, Get, Param, Patch, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { z } from 'zod';
import { classMaterialSchema } from '../../../../libs/contracts/src/index';
import { check } from '../http/validation';
import { ClassLibrary } from './class-library';
import { MAX_UPLOAD } from './source-text';
import { SourceWorker } from './source-worker';

const uploadSchema = z.strictObject({ name: z.string().trim().min(1).max(220), topicIds: z.string().max(10_000) });

@Controller('classes/:classId/library')
export class ClassLibraryController {
  constructor(
    private readonly materials: ClassLibrary,
    private readonly worker: SourceWorker,
  ) {}

  @Get()
  library(@Param('classId') id: string) {
    return this.materials.read(id);
  }

  @Post('files')
  @UseInterceptors(
    FileInterceptor('file', { limits: { fileSize: MAX_UPLOAD, files: 1, fields: 2, fieldSize: 10_000, parts: 4 } }),
  )
  async upload(@Param('classId') id: string, @Body() body: unknown, @UploadedFile() file?: Express.Multer.File) {
    const { name, topicIds } = check(uploadSchema, body);
    const input = check(classMaterialSchema, { name, topicIds: topicIds ? topicIds.split(',') : [] });
    const upload = file && { name: file.originalname, size: file.size, content: file.buffer };
    const material = await this.materials.addFile(id, input, upload);
    this.worker.wake();
    return material;
  }

  @Patch('materials/:materialId')
  update(@Param('classId') id: string, @Param('materialId') materialId: string, @Body() body: unknown) {
    return this.materials.update(id, materialId, check(classMaterialSchema, body));
  }
}
