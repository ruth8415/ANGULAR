import { Component, input, Input, output } from '@angular/core';
import { TaskResponse, TaskUpdateRequest } from '../../models/task-model';

@Component({
  selector: 'app-task-card',
  imports: [],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css',
})
export class TaskCard {
  task = input.required<TaskResponse>();
  delelteTask = output<number>();
  updateTask = output<{id: number, fields:TaskUpdateRequest}>();

  statuses = ['To Do', 'In Progress', 'Done'];
  priorities = ['Low', 'Medium', 'High'];

  onDelete() {
    this.delelteTask.emit(this.task().id);
  }

  updateField(id: number, fields: TaskUpdateRequest) {
    this.updateTask.emit({id,fields});
  }
}
