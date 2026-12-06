import { Service, signal, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Service()
export class ThemeService {
  private platformId = inject(PLATFORM_ID);
  private _isDark = signal(false);
  
  readonly isDark = this._isDark.asReadonly();

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('taskflow_theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      this._isDark.set(saved ? saved === 'dark' : prefersDark);
      
      effect(() => {
        const dark = this._isDark();
        document.documentElement.classList.toggle('dark', dark);
        localStorage.setItem('taskflow_theme', dark ? 'dark' : 'light');
      });
    }
  }

  toggle() {
    this._isDark.update((v) => !v);
  }
}