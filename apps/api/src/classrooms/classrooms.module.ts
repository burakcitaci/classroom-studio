import { Module } from '@nestjs/common';
import { PersistenceModule } from '../persistence/persistence.module.ts';
import { ClassroomsController } from './classrooms.controller.ts';
import { ClassroomsService } from './classrooms.service.ts';

@Module({
  imports: [PersistenceModule],
  controllers: [ClassroomsController],
  providers: [ClassroomsService],
  exports: [ClassroomsService],
})
export class ClassroomsModule {}
