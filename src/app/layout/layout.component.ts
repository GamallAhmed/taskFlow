import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { TaskService } from '../core/services/task.service';
import { ThemeService } from '../core/services/theme.service';
import { ToastContainerComponent } from '../shared/components/toast-container/toast-container.component';

@Component({
  imports: [FormsModule, RouterOutlet, RouterLink, RouterLinkActive,ToastContainerComponent],
  selector: 'app-layout',
  styleUrl: './layout.component.css',
  templateUrl: './layout.component.html',
})
export class LayoutComponent {
  taskService = inject(TaskService);
  themeService = inject(ThemeService);
  currentYear = new Date().getFullYear();
}