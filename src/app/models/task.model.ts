export interface Task {
  id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "in_progress" | "done";
  dueDate: Date;
  createdAt: Date;
}

export type TaskFilter = {
  searchText: string;
  status: "pending" | "in_progress" | "done" | "all";
  priority: "low" | "medium" | "high" | "all";
};

export type TaskSort = "dueDate" | "priority";
