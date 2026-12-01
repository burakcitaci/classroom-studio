import { Body, Controller, Get, Param, Patch, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { z } from 'zod';
import { classMaterialSchema, type ClassLibrary } from '../../../../libs/contracts/src/index.ts';
import { ClassroomsService } from '../classrooms/classrooms.service.ts';
import { check } from '../http/validation.ts';
import { MAX_UPLOAD } from './extract-text.ts';
import { SourcesService } from './sources.service.ts';

const uploadSchema = z.strictObject({ name: z.string().trim().min(1).max(220), topicIds: z.string().max(10_000) });

@Controller('classes/:classId/library')
export class ClassLibraryController {
  constructor(
    private readonly classrooms: ClassroomsService,
    private readonly sources: SourcesService,
  ) {}

  @Get()
  async library(@Param('classId') id: string): Promise<ClassLibrary> {
    await this.classrooms.validateContext({ classId: id, lessonId: null }, true);
    const [topics, materials] = await Promise.all([this.classrooms.topics(id), this.sources.libraryMaterials(id)]);
    return { topics, materials };
  }

  @Post('files')
  @UseInterceptors(
    FileInterceptor('file', { limits: { fileSize: MAX_UPLOAD, files: 1, fields: 2, fieldSize: 10_000, parts: 4 } }),
  )
  async upload(@Param('classId') id: string, @Body() body: unknown, @UploadedFile() file?: Express.Multer.File) {
    await this.classrooms.validateContext({ classId: id, lessonId: null });
    const { name, topicIds } = check(uploadSchema, body);
    return this.sources.addClassFile(
      id,
      check(classMaterialSchema, { name, topicIds: topicIds ? topicIds.split(',') : [] }),
      file,
    );
  }

  @Patch('materials/:materialId')
  async update(@Param('classId') id: string, @Param('materialId') materialId: string, @Body() body: unknown) {
    await this.classrooms.validateContext({ classId: id, lessonId: null });
    return this.sources.updateClassMaterial(id, materialId, check(classMaterialSchema, body));
  }
}
