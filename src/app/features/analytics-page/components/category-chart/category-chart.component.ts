import { Component, ElementRef, ViewChild, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common'; // ← ضيف
import { Chart, registerables } from 'chart.js';
import { TaskService } from '../../../../core/services/task.service';
import { ThemeService } from '../../../../core/services/theme.service';

Chart.register(...registerables);

@Component({
  selector: 'app-category-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-card rounded-2xl border border-default p-6 shadow-theme-sm">
      <h2 class="text-lg font-extrabold text-main mb-6">Task Distribution</h2>
      <div class="flex flex-col md:flex-row items-center gap-6">
        <div class="relative w-48 h-48 flex-shrink-0">
          <canvas #chartCanvas></canvas>
        </div>
        <div class="flex-1 space-y-2 w-full">
          @for (item of legendItems(); track item.label) {
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full" [style.background-color]="item.color"></span>
                <span class="text-sm font-semibold text-main">{{ item.label }}</span>
              </div>
              <span class="text-sm font-bold text-muted">{{ item.count }}</span>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class CategoryChartComponent implements AfterViewInit {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;
  
  private taskService = inject(TaskService);
  private themeService = inject(ThemeService);
  private platformId = inject(PLATFORM_ID); // ← ضيف
  private chart?: Chart;

  private colors = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];

  legendItems() {
    const dist = this.taskService.categoryDistribution();
    return Object.entries(dist).map(([label, count], i) => ({
      label,
      count,
      color: this.colors[i % this.colors.length],
    }));
  }

  ngAfterViewInit() {
    // ✅ نرسم بس لو في المتصفح
    if (isPlatformBrowser(this.platformId)) {
      this.createChart();
    }
  }

  createChart() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    const dist = this.taskService.categoryDistribution();
    const labels = Object.keys(dist);
    const values = Object.values(dist);
    const chartColors = labels.map((_, i) => this.colors[i % this.colors.length]);

    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    this.chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data: values,
          backgroundColor: chartColors,
          borderWidth: 0,
          hoverOffset: 4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: { display: false },
          tooltip: {
            titleFont: { family: 'Plus Jakarta Sans', weight: 'bold' as const },
            bodyFont: { family: 'Plus Jakarta Sans' },
            padding: 12,
            cornerRadius: 8,
          },
        },
      },
    });
  }
}