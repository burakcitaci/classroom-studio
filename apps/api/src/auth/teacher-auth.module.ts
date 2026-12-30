import { Module } from '@nestjs/common';
import { PersistenceModule } from '../persistence/persistence.module';
import { TeacherAuthController } from './teacher-auth.controller';
import { PostgresTeacherAuth } from './postgres-teacher-auth';

@Module({ imports: [PersistenceModule], controllers: [TeacherAuthController], providers: [PostgresTeacherAuth], exports: [PostgresTeacherAuth] })
export class TeacherAuthModule {}
