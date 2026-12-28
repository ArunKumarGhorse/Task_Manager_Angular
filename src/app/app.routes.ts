
import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { Tasks } from './components/tasks/tasks';
import { Completed } from './components/completed/completed';
import { Settings } from './components/settings/settings';
import { TaskForm } from './components/task-form/task-form';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'tasks', component: Tasks },
  { path: 'newTask', component: TaskForm },
  { path: 'completed', component: Completed },
  { path: 'settings', component: Settings },
  { path: 'task-form', component: TaskForm }
];
