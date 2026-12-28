import { Delete, HttpCode, Header, Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { z } from 'zod';
import {
  studentSchema,
  classChatSchema,
  classroomSchema,
  classTopicSchema,
  lessonSchema,
} from '../../../../libs/contracts/src/index';
import { ClassChat } from './class-chat';
import { check } from '../http/validation';
import { ClassroomsService } from './classrooms.service';

const archiveSchema = z.strictObject({ archived: z.boolean() });

@Controller('classes')
export class ClassroomsController {
  constructor(
    private readonly classrooms: ClassroomsService,
    private readonly chat: ClassChat,
  ) {}

  @Post('chat')
  suggest(@Body() body: unknown) {
    return this.chat.reply(check(classChatSchema, body));
  }

  @Get()
  list() {
    return this.classrooms.list();
  }

  @Post()
  create(@Body() body: unknown) {
    return this.classrooms.create(check(classroomSchema, body));
  }

  @Delete(':classId')
  @HttpCode(204)
  removeClass(@Param('classId') classId: string, @Body() body: unknown) {
    const expected = check(z.strictObject({ title: z.string().min(1), archived: z.boolean() }), body);
    return this.classrooms.removeClass(classId, expected);
  }

  @Delete(':classId/students/:studentId')
  @HttpCode(204)
  removeStudent(@Param('classId') classId: string, @Param('studentId') id: string, @Body() body: unknown) {
    return this.classrooms.removeStudent(classId, check(z.uuid(), id), check(studentSchema, body).name);
  }

  @Get(':classId/students')
  @Header('Cache-Control', 'no-store')
  students(@Param('classId') classId: string) {
    return this.classrooms.students(classId);
  }

  @Post(':classId/students')
  @Header('Cache-Control', 'no-store')
  addStudent(@Param('classId') classId: string, @Body() body: unknown) {
    return this.classrooms.saveStudent(classId, check(studentSchema, body).name);
  }

  @Patch(':classId/students/:studentId')
  @Header('Cache-Control', 'no-store')
  renameStudent(@Param('classId') classId: string, @Param('studentId') id: string, @Body() body: unknown) {
    return this.classrooms.saveStudent(classId, check(studentSchema, body).name, check(z.uuid(), id));
  }

  @Get(':classId')
  detail(@Param('classId') classId: string) {
    return this.classrooms.detail(classId);
  }

  @Patch(':classId')
  update(@Param('classId') classId: string, @Body() body: unknown) {
    return this.classrooms.update(classId, check(classroomSchema, body));
  }

  @Patch(':classId/status')
  archive(@Param('classId') classId: string, @Body() body: unknown) {
    return this.classrooms.archive(classId, check(archiveSchema, body).archived);
  }

  @Post(':classId/topics')
  createTopic(@Param('classId') classId: string, @Body() body: unknown) {
    return this.classrooms.saveTopic(classId, check(classTopicSchema, body).title);
  }

  @Patch(':classId/topics/:topicId')
  renameTopic(@Param('classId') classId: string, @Param('topicId') topicId: string, @Body() body: unknown) {
    return this.classrooms.saveTopic(classId, check(classTopicSchema, body).title, topicId);
  }

  @Post(':classId/topics/:topicId/move')
  moveTopic(@Param('classId') classId: string, @Param('topicId') topicId: string, @Body() body: unknown) {
    const { direction } = check(z.strictObject({ direction: z.enum(['up', 'down']) }), body);
    return this.classrooms.moveTopic(classId, topicId, direction);
  }

  @Post(':classId/lessons')
  createLesson(@Param('classId') classId: string, @Body() body: unknown) {
    return this.classrooms.createLesson(classId, check(lessonSchema, body));
  }

  @Patch(':classId/lessons/:lessonId')
  updateLesson(@Param('classId') classId: string, @Param('lessonId') lessonId: string, @Body() body: unknown) {
    return this.classrooms.updateLesson(classId, lessonId, check(lessonSchema, body));
  }
}
