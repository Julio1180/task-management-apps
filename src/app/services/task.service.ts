import { Injectable, signal } from "@angular/core";
import { Task, TaskFilter, TaskSort } from "../models/task.model";

@Injectable({
  providedIn: "root"
})
export class TaskService {
  private mockTasks: Task[] = [
    {
      id: "1",
      title: "Implementar login",
      description: "Crear sistema de autenticación",
      priority: "high",
      status: "in_progress",
      dueDate: new Date("2026-04-15"),
      createdAt: new Date("2026-03-20")
    },
    {
      id: "2",
      title: "Diseñar base de datos",
      description: "Modelar estructura de DB",
      priority: "high",
      status: "done",
      dueDate: new Date("2026-04-10"),
      createdAt: new Date("2026-03-10")
    },
    {
      id: "3",
      title: "Documentar API",
      description: "Crear swagger de endpoints",
      priority: "medium",
      status: "pending",
      dueDate: new Date("2026-05-01"),
      createdAt: new Date("2026-03-25")
    },
    {
      id: "4",
      title: "Pruebas unitarias",
      description: "Crear tests para módulos",
      priority: "low",
      status: "pending",
      dueDate: new Date("2026-05-20"),
      createdAt: new Date("2026-03-28")
    },
    {
      id: "5",
      title: "Revisar código",
      description: "Code review del equipo",
      priority: "medium",
      status: "pending",
      dueDate: new Date("2026-04-01"),
      createdAt: new Date("2026-03-31")
    }
  ];

  private tasks = signal<Task[]>(this.mockTasks);
  private filters = signal<TaskFilter>({
    searchText: "",
    status: "all",
    priority: "all"
  });
  private sortBy = signal<TaskSort>("dueDate");

  getTasks() {
    return this.tasks.asReadonly();
  }

  getFilters() {
    return this.filters.asReadonly();
  }

  getSortBy() {
    return this.sortBy.asReadonly();
  }

  getFilteredAndSortedTasks(): Task[] {
    const allTasks = this.tasks();
    const currentFilters = this.filters();
    const currentSort = this.sortBy();

    let filtered = allTasks.filter((task) => {
      const matchesText = task.title
        .toLowerCase()
        .includes(currentFilters.searchText.toLowerCase());
      const matchesStatus =
        currentFilters.status === "all" || task.status === currentFilters.status;
      const matchesPriority =
        currentFilters.priority === "all" ||
        task.priority === currentFilters.priority;

      return matchesText && matchesStatus && matchesPriority;
    });

    filtered.sort((a, b) => {
      if (currentSort === "dueDate") {
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      } else if (currentSort === "priority") {
        const priorityOrder: Record<string, number> = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      return 0;
    });

    return filtered;
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks().find((task) => task.id === id);
  }

  addTask(task: Omit<Task, "id" | "createdAt">): Task {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    this.tasks.update((tasks) => [...tasks, newTask]);
    return newTask;
  }

  updateTask(id: string, updates: Partial<Task>): Task | undefined {
    let updatedTask: Task | undefined;
    this.tasks.update((tasks) =>
      tasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      )
    );
    updatedTask = this.tasks().find((task) => task.id === id);
    return updatedTask;
  }

  deleteTask(id: string): void {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }

  setFilters(filters: Partial<TaskFilter>): void {
    this.filters.update((current) => ({ ...current, ...filters }));
  }

  setSortBy(sort: TaskSort): void {
    this.sortBy.set(sort);
  }

  getTasksSummary() {
    const tasks = this.tasks();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return {
      total: tasks.length,
      pending: tasks.filter((t) => t.status === "pending").length,
      completed: tasks.filter((t) => t.status === "done").length,
      overdue: tasks.filter(
        (t) =>
          t.status !== "done" &&
          new Date(t.dueDate) < today
      ).length
    };
  }
}
