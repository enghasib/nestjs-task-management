import { IsNotEmpty } from 'class-validator';
import { TaskStatus } from '../task.model';

export class CreateTaskDTO {
  @IsNotEmpty()
  title: string;

  @IsNotEmpty()
  description: string;
}

export class UpdateTaskDTO {
  title: string;
  description: string;
  status: TaskStatus;
}

export class TaskFilteredDTO {
  status: TaskStatus;
  search: string;
}
