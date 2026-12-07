import { Component, EventEmitter, Output, Input, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../../core/services/task.service';
import { ToastService } from '../../../core/services/toast.service';
import { Priority, Category, Task } from '../../../core/models/task.model';

@Component({
  selector: 'app-task-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-modal.component.html',
})
export class TaskModalComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  @Input() taskToEdit?: Task;

  private taskService = inject(TaskService);
  private toast = inject(ToastService);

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

  get isEditMode() {
    return !!this.taskToEdit;
  }

  ngOnInit() {
    // ✅ لو في وضع تعديل، املأ الفورم ببيانات التاسك
    if (this.taskToEdit) {
      this.title.set(this.taskToEdit.title);
      this.description.set(this.taskToEdit.description || '');
      this.priority.set(this.taskToEdit.priority);
      this.category.set(this.taskToEdit.category);
      this.dueDate.set(new Date(this.taskToEdit.dueDate).toISOString().split('T')[0]);
    }
  }

  getTodayString(): string {
    return new Date().toISOString().split('T')[0];
  }

  save() {
    if (!this.title().trim()) return;

    if (this.isEditMode && this.taskToEdit) {
      // ✅ تعديل
      this.taskService.updateTask(this.taskToEdit.id, {
        title: this.title(),
        description: this.description(),
        priority: this.priority(),
        category: this.category(),
        dueDate: new Date(this.dueDate()),
      });
      this.toast.show('Task updated! ✏️', 'info');
    } else {
      // ✅ إضافة
      this.taskService.addTask(
        this.title(),
        this.priority(),
        this.category(),
        this.description(),
        new Date(this.dueDate())
      );
      this.toast.show('Task added successfully! 🎉', 'success');
    }

    this.close.emit();
  }

  closeModal() {
    this.close.emit();
  }
}