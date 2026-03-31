import { Component, computed } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TaskService } from "../../services/task.service";

@Component({
  selector: "app-task-summary",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./task-summary.component.html",
  styleUrls: ["./task-summary.component.css"]
})
export class TaskSummaryComponent {
  constructor(private taskService: TaskService) { }

  summary = computed(() => this.taskService.getTasksSummary());
}
