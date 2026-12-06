import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../core/services/task.service';
import { TaskItemComponent } from '../../shared/components/task-item/task-item.component';
import { TaskModalComponent } from '../../shared/components/task-modal/task-modal.component';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskItemComponent, TaskModalComponent],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.css'
})
export class TasksPageComponent {
  taskService = inject(TaskService);
  showModal = signal(false);
}