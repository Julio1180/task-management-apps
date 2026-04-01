import { Component, computed, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { TaskService } from "../../services/task.service";
import { Task, TaskFilter } from "../../models/task.model";

@Component({
  selector: "app-task-list",
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: "./task-list.component.html",
  styleUrls: ["./task-list.component.css"]
})
export class TaskListComponent {
  searchText = signal("");
  selectedStatus = signal<TaskFilter["status"]>("all");
  selectedPriority = signal<TaskFilter["priority"]>("all");
  sortBy = signal<"dueDate" | "priority">("dueDate");

  priorities: Array<"low" | "medium" | "high" | "all"> = [
    "all",
    "low",
    "medium",
    "high"
  ];
  statuses: Array<"pending" | "in_progress" | "done" | "all"> = [
    "all",
    "pending",
    "in_progress",
    "done"
  ];

  constructor(private taskService: TaskService) { }

  filteredTasks = computed(() => {
    this.taskService.setFilters({
      searchText: this.searchText(),
      status: this.selectedStatus(),
      priority: this.selectedPriority()
    });
    this.taskService.setSortBy(this.sortBy());
    return this.taskService.getFilteredAndSortedTasks();
  });

  getStatusBadgeClass(status: Task["status"]): string {
    const classes: Record<Task["status"], string> = {
      pending: "badge-warning",
      in_progress: "badge-info",
      done: "badge-success"
    };
    return classes[status];
  }

  getPriorityBadgeClass(priority: Task["priority"]): string {
    const classes: Record<Task["priority"], string> = {
      low: "badge-secondary",
      medium: "badge-warning",
      high: "badge-danger"
    };
    return classes[priority];
  }

  toggleTaskStatus(task: Task): void {
    const nextStatus: Record<Task["status"], Task["status"]> = {
      pending: "in_progress",
      in_progress: "done",
      done: "pending"
    };
    this.taskService.updateTask(task.id, { status: nextStatus[task.status] });
  }

  deleteTask(id: string, event: Event): void {
    event.stopPropagation();
    if (confirm("¿Estás seguro de que deseas eliminar esta tarea?")) {
      this.taskService.deleteTask(id);
    }
  }

  formatDate(date: Date): string {
    const d = new Date(date);
    return d.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }

  isOverdue(dueDate: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today;
  }
}
