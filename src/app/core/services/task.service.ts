import { Service, signal, computed, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Task, Priority, Category } from '../models/task.model';

@Service()
export class TaskService {
  private _tasks = signal<Task[]>([]);
  readonly tasks = this._tasks.asReadonly();
  private platformId = inject(PLATFORM_ID);

  searchQuery = signal('');

  readonly progressStats = computed(() => {
    const all = this._tasks();
    const done = all.filter((t) => t.status === 'done').length;
    const total = all.length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, done, percent };
  });

  readonly weeklyChartData = computed(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const result: { day: string; count: number }[] = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateStr = date.toDateString();

      const count = this._tasks().filter(
        (t) => t.status === 'done' && t.completedAt?.toDateString() === dateStr
      ).length;

      result.push({ day: days[date.getDay()], count });
    }
    return result;
  });

  readonly categoryDistribution = computed(() => {
    const distribution: Record<string, number> = {};
    this._tasks().forEach((t) => {
      const cat = t.category || 'Other';
      distribution[cat] = (distribution[cat] || 0) + 1;
    });
    return distribution;
  });

  readonly streakCount = computed(() => {
    const completed = this._tasks().filter((t) => t.status === 'done' && t.completedAt);
    if (completed.length === 0) return 0;

    const completedDays = new Set(completed.map((t) => t.completedAt!.toDateString()));
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let streak = 0;
    let checkDate = new Date(today);

    if (!completedDays.has(checkDate.toDateString())) {
      checkDate.setDate(checkDate.getDate() - 1);
    }

    while (completedDays.has(checkDate.toDateString())) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }
    return streak;
  });

  readonly completedTasksList = computed(() =>
    this._tasks()
      .filter((t) => t.status === 'done' && t.completedAt)
      .sort((a, b) => b.completedAt!.getTime() - a.completedAt!.getTime())
  );

  readonly todayTasks = computed(() => {
    const todayStr = new Date().toDateString();
    const query = this.searchQuery().toLowerCase();
    return this._tasks().filter(
      (t) =>
        t.status === 'pending' &&
        t.dueDate.toDateString() === todayStr &&
        t.title.toLowerCase().includes(query)
    );
  });

  readonly completedTasks = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this._tasks().filter(
      (t) => t.status === 'done' && t.title.toLowerCase().includes(query)
    );
  });

 readonly weeklyTasks = computed(() => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const query = this.searchQuery().toLowerCase();

  return this._tasks().filter((t) => {
    if (t.status !== 'pending') return false;
    const due = new Date(t.dueDate);
    due.setHours(0, 0, 0, 0);
    return due > today && t.title.toLowerCase().includes(query);
  });
});
  readonly overdueTasks = computed(() => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const query = this.searchQuery().toLowerCase();

  return this._tasks().filter((t) => {
    if (t.status !== 'pending') return false;
    const due = new Date(t.dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today && t.title.toLowerCase().includes(query);
  });
});
  constructor() {
    this._tasks.set(this.loadFromStorage());
    if (isPlatformBrowser(this.platformId)) {
      effect(() => {
        localStorage.setItem('taskflow_tasks', JSON.stringify(this._tasks()));
      });
    }
  }

  addTask(title: string, priority: Priority, category: Category, description?: string, dueDate: Date = new Date()) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      priority,
      category,
      description,
      status: 'pending',
      dueDate,
    };
    this._tasks.update((prev) => [...prev, newTask]);
  }

  // ✅ دالة التعديل
  updateTask(
    id: string,
    updates: Partial<Pick<Task, 'title' | 'description' | 'priority' | 'category' | 'dueDate'>>
  ) {
    this._tasks.update((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  }

  toggleTask(id: string) {
    this._tasks.update((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status: t.status === 'done' ? 'pending' : 'done',
              completedAt: t.status === 'done' ? undefined : new Date(),
            }
          : t
      )
    );
  }

  moveTask(taskId: string, targetList: 'today' | 'upcoming' | 'completed') {
    this._tasks.update((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (targetList === 'completed') {
          return { ...t, status: 'done', completedAt: new Date() };
        }
        if (targetList === 'today') {
          return { ...t, status: 'pending', dueDate: today, completedAt: undefined };
        }
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        return { ...t, status: 'pending', dueDate: tomorrow, completedAt: undefined };
      })
    );
  }

  deleteTask(id: string) {
    this._tasks.update((prev) => prev.filter((t) => t.id !== id));
  }

  private loadFromStorage(): Task[] {
    if (!isPlatformBrowser(this.platformId)) return [];

    try {
      const raw = localStorage.getItem('taskflow_tasks');
      if (raw) {
        return JSON.parse(raw).map((t: any) => ({
          ...t,
          dueDate: new Date(t.dueDate),
          completedAt: t.completedAt ? new Date(t.completedAt) : undefined,
        }));
      }
    } catch (e) {
      console.error('Error loading tasks', e);
    }

    const today = new Date();
    return [
      { id: '1', title: 'Learn Angular Signals', priority: 'high', category: 'Development', status: 'pending', dueDate: today },
      { id: '2', title: 'Review PR #42', priority: 'medium', category: 'Work', status: 'pending', dueDate: today },
      { id: '3', title: 'Setup Project', priority: 'high', category: 'Work', status: 'done', dueDate: today, completedAt: today },
    ];
  }
}