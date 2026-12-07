import { Service, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

@Service()
export class ToastService {
  private _toasts = signal<Toast[]>([]);
  readonly toasts = this._toasts.asReadonly();

  private counter = 0;

  show(message: string, type: ToastType = 'success') {
    const id = ++this.counter;
    this._toasts.update((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      this._toasts.update((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }

  dismiss(id: number) {
    this._toasts.update((prev) => prev.filter((t) => t.id !== id));
  }
}