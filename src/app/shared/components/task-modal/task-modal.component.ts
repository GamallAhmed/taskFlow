import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../../core/services/task.service';
import { Priority, Category } from '../../../core/models/task.model';

@Component({
  selector: 'app-task-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-modal.component.html',
})
export class TaskModalComponent {
  @Output() close = new EventEmitter<void>();

  private taskService = inject(TaskService);

  // Form State
  title = signal('');
  description = signal('');
  priority = signal<Priority>('medium');
  category = signal<Category>('Work');
  dueDate = signal<string>(this.getTodayString());

  priorities: { value: Priority; label: string; color: string }[] = [
    { value: 'low', label: 'Low', color: 'bg-emerald-100 text-emerald-700 border-emerald-300' },
    { value: 'medium', label: 'Medium', color: 'bg-amber-100 text-amber-700 border-amber-300' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-700 border-red-300' },
  ];

  categories: Category[] = ['Work', 'Study', 'Personal', 'Development', 'Design'];

  getTodayString(): string {
    return new Date().toISOString().split('T')[0];
  }

  save() {
    if (!this.title().trim()) return;

    this.taskService.addTask(
      this.title(),
      this.priority(),
      this.category(),
      this.description(),
      new Date(this.dueDate())
    );

    this.close.emit();
  }

  closeModal() {
    this.close.emit();
  }
}