import { TaskFilteredDTO, UpdateTaskDTO } from './dto/task.dto';
import { Task, TaskStatus } from './task.model';
import { Injectable } from '@nestjs/common';
import * as uuid from 'uuid';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  createTask(title: string, description: string): Task {
    const task: Task = {
      id: uuid.v1(),
      title,
      description,
      status: TaskStatus.OPEN,
    };
    this.tasks.push(task);
    return task;
  }

  getAllTask(): Task[] {
    return this.tasks;
  }

  getFilteredTasks({ status, search }: TaskFilteredDTO): Task[] {
    let task = this.getAllTask();

    if (status) {
      task = this.getTaskByStatus(status);
    }

    if (search) {
      task = task.filter((task) => {
        task.title.includes(search) || task.description.includes(search);
      });
    }
    return task;
  }

  getTaskByStatus(status: TaskStatus): Task[] {
    return this.tasks.filter((task) => task.status === status);
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  updateTask(id: string, { title, description, status }: UpdateTaskDTO): Task {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);
    const task = this.tasks[taskIndex];
    return (this.tasks[taskIndex] = {
      id: task.id,
      title: title !== '' ? title : task.title,
      description: description !== '' ? description : task.description,
      status: status ?? task.status,
    });
  }

  deleteTaskById(id: string) {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);
    this.tasks.splice(taskIndex, 1);
  }
}
