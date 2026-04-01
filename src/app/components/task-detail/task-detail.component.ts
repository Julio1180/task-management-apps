import { Component, OnInit, computed, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, ActivatedRoute, RouterLink } from "@angular/router";
import { TaskService } from "../../services/task.service";
import { Task } from "../../models/task.model";

@Component({
  selector: "app-task-detail",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./task-detail.component.html",
  styleUrls: ["./task-detail.component.css"]
})
export class TaskDetailComponent implements OnInit {
  taskId = signal<string | null>(null);
  task = computed(() => {
    const id = this.taskId();
    return id ? this.taskService.getTaskById(id) : undefined;
  });

  isEditMode = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get("id");
      if (id) {
        this.taskId.set(id);
      }
    });
  }

  goBack(): void {
    this.router.navigate(["/tasks"]);
  }

  editTask(): void {
    this.router.navigate(["/tasks", this.taskId(), "edit"]);
  }

  deleteTask(): void {
    if (confirm("¿Estás seguro de que deseas eliminar esta tarea?")) {
      this.taskService.deleteTask(this.taskId()!);
      this.router.navigate(["/tasks"]);
    }
  }

  getStatusLabel(status: Task["status"]): string {
    return status.replace("_", " ");
  }

  formatDate(date: Date): string {
    const d = new Date(date);
    return d.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  isOverdue(dueDate: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today;
  }

  getStatusIcon(status: Task["status"]): string {
    const icons: Record<Task["status"], string> = {
      pending: "⭕",
      in_progress: "🔄",
      done: "✅"
    };
    return icons[status];
  }

  getPriorityIcon(priority: Task["priority"]): string {
    const icons: Record<Task["priority"], string> = {
      low: "📍",
      medium: "🔷",
      high: "🔴"
    };
    return icons[priority];
  }
}
