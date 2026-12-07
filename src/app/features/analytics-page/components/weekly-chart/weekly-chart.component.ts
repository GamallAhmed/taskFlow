import { Component, ElementRef, ViewChild, AfterViewInit, inject, effect, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common'; // ← ضيف
import { Chart, registerables } from 'chart.js';
import { TaskService } from '../../../../core/services/task.service';
import { ThemeService } from '../../../../core/services/theme.service';

Chart.register(...registerables);

@Component({
  selector: 'app-weekly-chart',
  standalone: true,
  template: `
    <div class="bg-card rounded-2xl border border-default p-6 shadow-theme-sm">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-extrabold text-main">Weekly Completion</h2>
        <span class="text-xs font-bold px-3 py-1 rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300">
          Last 7 days
        </span>
      </div>
      <div class="relative h-64">
        <canvas #chartCanvas></canvas>
      </div>
    </div>
  `,
})
export class WeeklyChartComponent implements AfterViewInit {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;
  
  private taskService = inject(TaskService);
  private themeService = inject(ThemeService);
  private platformId = inject(PLATFORM_ID); // ← ضيف
  private chart?: Chart;

  constructor() {
    effect(() => {
      const data = this.taskService.weeklyChartData();
      const isDark = this.themeService.isDark();
      
      // ✅ نتأكد إننا في المتصفح قبل التحديث
      if (this.chart && isPlatformBrowser(this.platformId)) {
        this.updateChart(data, isDark);
      }
    });
  }

  ngAfterViewInit() {
    // ✅ نرسم بس لو في المتصفح
    if (isPlatformBrowser(this.platformId)) {
      this.createChart();
    }
  }

  createChart() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    const isDark = this.themeService.isDark();
    const data = this.taskService.weeklyChartData();
    
    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, '#6366f1');
    gradient.addColorStop(1, '#8b5cf6');

    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.map((d) => d.day),
        datasets: [
          {
            label: 'Tasks Completed',
            data: data.map((d) => d.count),
            backgroundColor: gradient,
            borderRadius: 8,
            borderSkipped: false,
            barThickness: 24,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: isDark ? '#1e293b' : '#0f172a',
            titleFont: { family: 'Plus Jakarta Sans', weight: 'bold' as const },
            bodyFont: { family: 'Plus Jakarta Sans' },
            padding: 12,
            cornerRadius: 8,
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              color: isDark ? '#94a3b8' : '#64748b',
              font: { family: 'Plus Jakarta Sans', weight: 'bold' as const, size: 12 },
            },
          },
          y: {
            beginAtZero: true,
            grid: { color: isDark ? '#334155' : '#f1f5f9' },
            ticks: {
              color: isDark ? '#94a3b8' : '#64748b',
              font: { family: 'Plus Jakarta Sans', size: 11 },
              stepSize: 1,
            },
          },
        },
      },
    });
  }

  updateChart(data: { day: string; count: number }[], isDark: boolean) {
    if (!this.chart) return;
    
    this.chart.data.labels = data.map((d) => d.day);
    this.chart.data.datasets[0].data = data.map((d) => d.count);
    
    const scales = this.chart.options.scales;
    if (scales) {
      const xTicks = scales['x']?.ticks;
      const yTicks = scales['y']?.ticks;
      const yGrid = scales['y']?.grid;
      
      if (xTicks) xTicks.color = isDark ? '#94a3b8' : '#64748b';
      if (yTicks) yTicks.color = isDark ? '#94a3b8' : '#64748b';
      if (yGrid) yGrid.color = isDark ? '#334155' : '#f1f5f9';
    }
    
    this.chart.update();
  }
}