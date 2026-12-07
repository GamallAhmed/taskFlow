import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../../core/models/task.model';
import { TaskService } from '../../../core/services/task.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="group flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer"
         [class]="task.status === 'done' 
           ? 'bg-input border-default opacity-75' 
           : 'bg-card border-default hover:border-strong hover:shadow-theme-md'">
      
      <!-- Checkbox -->
      <button (click)="toggle()" 
              class="mt-0.5 w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-all"
              [class]="task.status === 'done' 
                ? 'bg-emerald-500 border-emerald-500 text-white' 
                : 'border-slate-400 hover:border-brand-primary'">
        @if (task.status === 'done') {
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
          </svg>
        }
      </button>

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <p class="text-sm font-bold text-main truncate"
           [class.line-through]="task.status === 'done'"
           [class.text-muted]="task.status === 'done'">
          {{ task.title }}
        </p>
        
        <div class="flex items-center gap-2 mt-2">
          <span class="text-[10px] px-2 py-0.5 rounded-md font-extrabold uppercase tracking-wide"
                [ngClass]="{
                  'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-300': task.priority === 'high',
                  'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300': task.priority === 'medium',
                  'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300': task.priority === 'low'
                }">
            {{ task.priority }}
          </span>
        </div>
      </div>

      <!-- ✅ Edit Button -->
      <button (click)="onEdit()" 
              class="opacity-0 group-hover:opacity-100 text-subtle hover:text-brand-primary transition-all p-1">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
        </svg>
      </button>

      <!-- Delete Button -->
      <button (click)="confirmDelete.set(true)" 
              class="opacity-0 group-hover:opacity-100 text-subtle hover:text-red-500 transition-all p-1">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3"/>
        </svg>
      </button>
    </div>

    <!-- Confirm Delete Modal -->
    @if (confirmDelete()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
           (click)="confirmDelete.set(false)">
        <div class="bg-card rounded-2xl shadow-2xl w-full max-w-sm p-6 border border-default"
             (click)="$event.stopPropagation()">
          
          <div class="flex items-start gap-3 mb-5">
            <div class="w-10 h-10 rounded-full bg-red-100 dark:bg-red-500/20 flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
              </svg>
            </div>
            <div>
              <h3 class="text-base font-extrabold text-main">Delete Task?</h3>
              <p class="text-sm text-muted font-medium mt-1">This action cannot be undone.</p>
            </div>
          </div>

          <div class="flex gap-3">
            <button (click)="confirmDelete.set(false)"
                    class="flex-1 px-4 py-2.5 bg-input border border-default text-muted font-bold text-sm rounded-xl hover:bg-main transition-colors">
              Cancel
            </button>
            <button (click)="confirmRemove()"
                    class="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white font-bold text-sm rounded-xl transition-colors">
              Delete
            </button>
          </div>
        </div>
      </div>
    }
  `
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;
  @Output() edit = new EventEmitter<Task>(); // ← ضيف ده

  private svc = inject(TaskService);
  private toast = inject(ToastService);

  confirmDelete = signal(false);

  toggle() {
    this.svc.toggleTask(this.task.id);
    const isDone = this.task.status === 'pending';
    this.toast.show(
      isDone ? 'Task completed! ✅' : 'Task moved back to pending',
      'success'
    );
  }

  onEdit() {
    this.edit.emit(this.task); // ← ضيف ده
  }

  confirmRemove() {
    this.svc.deleteTask(this.task.id);
    this.confirmDelete.set(false);
    this.toast.show('Task deleted', 'error');
  }
}