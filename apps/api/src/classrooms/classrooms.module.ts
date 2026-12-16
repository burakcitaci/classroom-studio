import { Module } from '@nestjs/common';
import { PersistenceModule } from '../persistence/persistence.module';
import { StudioStore } from '../persistence/studio-store';
import { PostgresClassrooms } from './postgres-classrooms';
import { ClassroomsController } from './classrooms.controller';
import { ClassroomsService } from './classrooms.service';

@Module({
  imports: [PersistenceModule],
  controllers: [ClassroomsController],
  providers: [
    {
      provide: ClassroomsService,
      inject: [StudioStore],
      useFactory: (store: StudioStore) => new ClassroomsService(new PostgresClassrooms(store)),
    },
  ],
  exports: [ClassroomsService],
})
export class ClassroomsModule {}
