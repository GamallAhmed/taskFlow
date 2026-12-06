import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../../core/models/task.model';
import { TaskService } from '../../../core/services/task.service';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="group flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer"
         [class]="task.status === 'done' 
           ? 'bg-slate-50 border-slate-200' 
           : 'bg-white border-slate-200 hover:border-brand-primary hover:shadow-md'">
      
      <!-- Checkbox -->
      <button (click)="toggle()" 
              class="mt-0.5 w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-all"
              [class]="task.status === 'done' 
                ? 'bg-emerald-500 border-emerald-500 text-white' 
                : 'border-slate-300 hover:border-brand-primary'">
        @if (task.status === 'done') {
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
          </svg>
        }
      </button>

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium text-slate-900 truncate"
           [class.line-through]="task.status === 'done'"
           [class.text-slate-400]="task.status === 'done'">
          {{ task.title }}
        </p>
        
        <!-- Badges -->
        <div class="flex items-center gap-2 mt-1.5">
          <span class="text-[10px] px-1.5 py-0.5 rounded font-semibold uppercase tracking-wide"
                [ngClass]="{
                  'bg-red-100 text-red-700': task.priority === 'high',
                  'bg-amber-100 text-amber-700': task.priority === 'medium',
                  'bg-emerald-100 text-emerald-700': task.priority === 'low'
                }">
            {{ task.priority }}
          </span>
        </div>
      </div>

      <!-- Delete Button -->
      <button (click)="remove()" 
              class="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition-all p-1">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3"/>
        </svg>
      </button>
    </div>
  `
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;
  private svc = inject(TaskService);

  toggle() { this.svc.toggleTask(this.task.id); }
  remove() { this.svc.deleteTask(this.task.id); }
}