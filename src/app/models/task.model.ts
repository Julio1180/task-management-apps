export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'pending' | 'in_progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: Date;
  createdAt: Date;
}

export type TaskFilter = {
  searchText: string;
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
};

export type TaskSort = 'dueDate' | 'priority';
