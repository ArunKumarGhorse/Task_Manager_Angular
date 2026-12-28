import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { TaskService } from '../../services/task.service'
import { Task } from '../../models/task.model';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';

@Component({
  imports: [RouterLink, FormsModule, NgFor],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks {
  tasks: Task[] = [];
  stats: any;
  searchText = '';
  selectedStatus = 'all';
  selectedPriority = 'all';
  constructor(private taskService: TaskService, private router: Router) {
    this.tasks = this.taskService.getTasks();
    this.stats = this.taskService.getTasksStatus();
  }
  onDelete(id: number) {
    this.taskService.deteleTasks(id);
    this.tasks = this.taskService.getTasks();
  }
  onEdit(task: Task) {
    this.router.navigate(['/newTask'], {
      state: { task: task }
    });
  }

  get filteredTasks(): Task[] {
    return this.tasks.filter(task => {

      const matchesSearch = task.title
        .toLowerCase()
        .includes(this.searchText.toLowerCase());

      const matchesStatus =
        this.selectedStatus === 'all' ||
        task.status === this.selectedStatus;

      const matchesPriority =
        this.selectedPriority === 'all' ||
        task.priority === this.selectedPriority;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }

}
