import { Body, ConflictException, Controller, Delete, ForbiddenException, Get, HttpCode, NotFoundException, Param, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { z } from 'zod';
import { StudioStore } from '../persistence/studio-store';
import { check } from '../http/validation';
import { MAX_UPLOAD } from './source-text';
import { SourcesService } from './sources.service';
import { SourceWorker } from './source-worker';

const linkSchema = z.strictObject({ source_id: z.uuid(), display_name: z.string().trim().min(1).max(220).optional() });
const row = z.uuid();

@Controller()
export class TeacherLibraryController {
  constructor(private readonly store: StudioStore, private readonly sources: SourcesService, private readonly worker: SourceWorker) {}

  @Get('library')
  list() {
    return this.store.all(
      `SELECT s.id, s.name, s.type, s.file_ext, s.status, s.error, s.position, s.archived, s.material_id,
        (SELECT count(*)::int FROM chunks WHERE source_id = s.id) AS chunk_count,
        (SELECT count(*)::int FROM chunks WHERE source_id = s.id) AS "chunkCount",
        EXISTS (SELECT 1 FROM sources linked WHERE linked.doc_id IS NOT NULL
          AND (linked.original_id = s.id OR linked.material_id = s.id)) AS used_by_documents,
        (s.doc_id IS NULL AND s.status IN ('ready', 'error') AND count(m.source_id) = 0 AND NOT EXISTS
          (SELECT 1 FROM sources linked WHERE linked.original_id = s.id OR linked.material_id = s.id)) AS deletable,
        COALESCE(jsonb_agg(jsonb_build_object('class_id', c.id, 'class_name', c.title, 'display_name', m.display_name, 'source_id', s.id))
          FILTER (WHERE c.id IS NOT NULL), '[]'::jsonb) AS linked_classes
       FROM sources s LEFT JOIN class_materials m ON m.source_id = s.id
       LEFT JOIN classrooms c ON c.id = m.class_id
       WHERE s.owner_id = studio_actor() AND s.doc_id IS NULL
       GROUP BY s.id ORDER BY s.position DESC`,
    );
  }

  @Post('library/upload')
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: MAX_UPLOAD, files: 1, fields: 0, parts: 2 } }))
  async upload(@UploadedFile() file?: Express.Multer.File) {
    const id = await this.sources.addLibraryFile(file && { name: file.originalname, size: file.size, content: file.buffer });
    this.worker.wake();
    return { id };
  }

  @Delete('library/:sourceId')
  @HttpCode(204)
  async remove(@Param('sourceId') sourceId: string) {
    if (!row.safeParse(sourceId).success) throw new NotFoundException();
    await this.store.transaction(async () => {
      const source = await this.store.one<{ doc_id: string | null; status: string }>(
        'SELECT doc_id, status FROM sources WHERE id = $1 AND owner_id = studio_actor() FOR UPDATE', sourceId);
      if (!source) throw new NotFoundException();
      if (source.doc_id || !['ready', 'error'].includes(source.status) ||
          await this.store.one('SELECT 1 FROM class_materials WHERE source_id = $1', sourceId) ||
          await this.store.one('SELECT 1 FROM sources WHERE original_id = $1 OR material_id = $1', sourceId))
        throw new ConflictException('This source is still linked to a class or document.');
      await this.store.run('DELETE FROM chunks WHERE source_id = $1', sourceId);
      await this.store.run('DELETE FROM sources WHERE id = $1', sourceId);
    });
    await this.sources.removeLibraryFile(sourceId);
  }

  // Check the class owner before the source owner; never reveal another teacher's link state.
  @Post('classes/:classId/materials')
  async link(@Param('classId') classId: string, @Body() body: unknown) {
    const input = check(linkSchema, body);
    return this.store.transaction(async () => {
      if (!row.safeParse(classId).success || !(await this.store.one('SELECT 1 FROM classrooms WHERE id = $1 AND owner_id = studio_actor()', classId)))
        throw new ForbiddenException();
      const source = await this.store.one<{ name: string; archived: boolean }>(
        'SELECT name, archived FROM sources WHERE id = $1 AND owner_id = studio_actor()', input.source_id);
      if (!source) throw new ForbiddenException();
      if (source.archived) throw new ConflictException('This source is archived.');
      const inserted = await this.store.one<{ source_id: string }>(
        `INSERT INTO class_materials (class_id, source_id, display_name) VALUES ($1,$2,$3)
         ON CONFLICT DO NOTHING RETURNING source_id`, classId, input.source_id, input.display_name ?? source.name);
      if (!inserted) throw new ConflictException('This source is already linked to the class.');
      return inserted;
    });
  }

  @Delete('classes/:classId/materials/:sourceId')
  @HttpCode(204)
  async unlink(@Param('classId') classId: string, @Param('sourceId') sourceId: string) {
    if (!row.safeParse(classId).success || !(await this.store.one('SELECT 1 FROM classrooms WHERE id = $1 AND owner_id = studio_actor()', classId)))
      throw new ForbiddenException();
    if (!row.safeParse(sourceId).success) throw new NotFoundException();
    const { changes } = await this.store.run('DELETE FROM class_materials WHERE class_id = $1 AND source_id = $2', classId, sourceId);
    if (!changes) throw new NotFoundException();
  }
}
