import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-4 right-4 left-4 sm:left-auto sm:top-6 sm:right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      @for (toast of toastService.toasts(); track toast.id) {
        <div 
          class="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-theme-lg border backdrop-blur-md sm:min-w-[280px] max-w-md animate-slide-in"
          [ngClass]="{
            'bg-emerald-50 dark:bg-emerald-500/20 border-emerald-200 dark:border-emerald-500/40': toast.type === 'success',
            'bg-red-50 dark:bg-red-500/20 border-red-200 dark:border-red-500/40': toast.type === 'error',
            'bg-indigo-50 dark:bg-indigo-500/20 border-indigo-200 dark:border-indigo-500/40': toast.type === 'info'
          }">
          
          <div class="flex-shrink-0">
            @if (toast.type === 'success') {
              <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
              </svg>
            } @else if (toast.type === 'error') {
              <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            } @else {
              <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            }
          </div>

          <p class="flex-1 text-xs sm:text-sm font-semibold"
             [ngClass]="{
               'text-emerald-700 dark:text-emerald-300': toast.type === 'success',
               'text-red-700 dark:text-red-300': toast.type === 'error',
               'text-indigo-700 dark:text-indigo-300': toast.type === 'info'
             }">
            {{ toast.message }}
          </p>

          <button (click)="toastService.dismiss(toast.id)" 
                  class="shrink-0 text-slate-400 hover:text-slate-600 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastContainerComponent {
  toastService = inject(ToastService);
}