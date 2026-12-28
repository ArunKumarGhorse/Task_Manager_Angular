
import { Component, OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  selector: 'app-task-form',
  styleUrl: './task-form.css',
  templateUrl: './task-form.html',
})
export class TaskForm implements OnInit {
  editTaskId: number | null = null;
  ngOnInit() {
    const task = history.state.task;

    if (task) {
      this.editTaskId = task.id;
      this.taskForm.patchValue(task);
    }
  }

  constructor(private taskService: TaskService) { }

  taskForm = new FormGroup({
    title: new FormControl('', Validators.required),
    description: new FormControl(''),
    priority: new FormControl('medium', Validators.required),
    dueDate: new FormControl(''),
    status: new FormControl('pending')
  });

  onSubmit() {
  if (this.taskForm.valid) {

    const newTask: Task = {
      id: this.editTaskId ?? Date.now(),
      title: this.taskForm.value.title!,
      description: this.taskForm.value.description || '',
      priority: this.taskForm.value.priority as Task['priority'],
      dueDate: this.taskForm.value.dueDate || '',
      status: this.taskForm.value.status as Task['status']
    };

    if (this.editTaskId !== null) {
      this.taskService.updateTask(this.editTaskId, newTask);
    } else {
      this.taskService.addTask(newTask);
    }
  }
}
}
