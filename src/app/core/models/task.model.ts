export type Priority ='low' | 'medium' | 'high';
export type TaskStatus ='pending' | 'done';
export type Category = 'Work' | 'Study' | 'Personal' | 'Development' | 'Design';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  category: Category;
  status: TaskStatus;
  dueDate: Date;
  completedAt?: Date;
}