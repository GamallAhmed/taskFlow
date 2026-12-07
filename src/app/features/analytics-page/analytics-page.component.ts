import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../core/services/task.service';
import { WeeklyChartComponent } from './components/weekly-chart/weekly-chart.component';
import { CategoryChartComponent } from './components/category-chart/category-chart.component';

@Component({
  selector: 'app-analytics-page',
  standalone: true,
  imports: [CommonModule, WeeklyChartComponent, CategoryChartComponent],
  templateUrl: './analytics-page.component.html',
  styleUrl: './analytics-page.component.css',
})
export class AnalyticsPageComponent {
  taskService = inject(TaskService);
}