import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';
import { Completed } from '../components/completed/completed';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasks: Task[] = [];

  addTask(task: Task): void {
    this.tasks.push(task);
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  deteleTasks(id: Number): void {
    this.tasks = this.tasks.filter(task => task.id != id);
  }

  updateTask(id: number, updatedTask: Task): void {
    this.tasks = this.tasks.map(task =>
      task.id === id ? updatedTask : task
    );
  }

  getTasksStatus() {
    return {
      total: this.tasks.length,
      pending: this.tasks.filter(t => t.status === "pending").length,
      completed: this.tasks.filter(t => t.status === "completed").length,
      inprogress: this.tasks.filter(t => t.status === 'inprogress').length
    }
  }

  getRecentTasks(): Task[] {
    return [...this.tasks]
      .reverse()
      .slice(0, 5);
  }
}