import { Routes } from '@angular/router';
import { TasksPageComponent } from './features/tasks-page/tasks-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { 
    path: 'tasks', 
    component: TasksPageComponent, 
    title: 'My Tasks - Taskly'  // ← غير هنا
  },
  { 
    path: 'analytics', 
    loadComponent: () => import('./features/analytics-page/analytics-page.component')
      .then(m => m.AnalyticsPageComponent), 
    title: 'Analytics - Taskly'  // ← غير هنا
  },
  { path: '**', redirectTo: 'tasks' },
];