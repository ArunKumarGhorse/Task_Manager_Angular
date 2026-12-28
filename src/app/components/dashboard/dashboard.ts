import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { inject } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';
@Component({
  imports: [RouterLink, NgFor, NgClass],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})

export class Dashboard {
  private taskService = inject(TaskService);

  stats = this.taskService.getTasksStatus();

  recentTasks= this.taskService.getRecentTasks();
}