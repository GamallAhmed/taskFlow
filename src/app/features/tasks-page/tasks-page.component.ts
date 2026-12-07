import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule, CdkDragDrop } from '@angular/cdk/drag-drop';
import { TaskService } from '../../core/services/task.service';
import { TaskItemComponent } from '../../shared/components/task-item/task-item.component';
import { TaskModalComponent } from '../../shared/components/task-modal/task-modal.component';
import { Task } from '../../core/models/task.model';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskItemComponent, TaskModalComponent, DragDropModule],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.css'
})
export class TasksPageComponent {
  taskService = inject(TaskService);
  showModal = signal(false);
  editingTask = signal<Task | undefined>(undefined);

drop(event: CdkDragDrop<any>, targetList: 'today' | 'upcoming' | 'completed') {
  if (event.previousContainer === event.container) return;
  const taskId = event.item.data as string;
  this.taskService.moveTask(taskId, targetList);
}

  openEditModal(task: Task) {
    this.editingTask.set(task);
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.editingTask.set(undefined);
  }
}