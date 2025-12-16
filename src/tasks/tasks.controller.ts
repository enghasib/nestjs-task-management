import { CreateTaskDTO, TaskFilteredDTO, UpdateTaskDTO } from './dto/task.dto';
import type { Task } from './task.model';
import { TasksService } from './tasks.service';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post()
  @UsePipes(ValidationPipe)
  createTask(@Body() { title, description }: CreateTaskDTO): Task {
    return this.tasksService.createTask(title, description);
  }

  @Get()
  getTasks(@Query() taskFilteredDto: TaskFilteredDTO): Task[] {
    if (!Object.keys(taskFilteredDto).length) {
      return this.tasksService.getAllTask();
    }
    return this.tasksService.getFilteredTasks(taskFilteredDto);
  }

  @Get(':id')
  getTaskById(@Param('id') taskId: string) {
    return this.tasksService.getTaskById(taskId);
  }

  @Patch(':id/status')
  updateTask(
    @Param('id') taskId: string,
    @Body() updateTaskDto: UpdateTaskDTO,
  ) {
    return this.tasksService.updateTask(taskId, updateTaskDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteTaskById(@Param('id') taskId: string) {
    this.tasksService.deleteTaskById(taskId);
    return;
  }
}
