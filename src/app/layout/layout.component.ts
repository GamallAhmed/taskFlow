import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksPageComponent } from '../features/tasks-page/tasks-page.component';
import { TaskService } from '../core/services/task.service';
import { ThemeService } from '../core/services/theme.service';

@Component({
  imports: [TasksPageComponent, FormsModule],
  selector: 'app-layout',
  styleUrl: './layout.component.css',
  templateUrl: './layout.component.html',
})
export class LayoutComponent {
  taskService = inject(TaskService);
  themeService = inject(ThemeService); 
}