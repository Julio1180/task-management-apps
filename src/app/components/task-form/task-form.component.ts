import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router, ActivatedRoute } from "@angular/router";
import { TaskService } from "../../services/task.service";
import { Task } from "../../models/task.model";

@Component({
  selector: "app-task-form",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./task-form.component.html",
  styleUrls: ["./task-form.component.css"]
})
export class TaskFormComponent implements OnInit {
  form: FormGroup;
  isEditMode = false;
  taskId: string | null = null;
  loading = false;
  errorMessage = "";

  priorities: Array<"low" | "medium" | "high"> = ["low", "medium", "high"];
  statuses: Array<"pending" | "in_progress" | "done"> = [
    "pending",
    "in_progress",
    "done"
  ];

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      title: ["", [Validators.required, Validators.minLength(3)]],
      description: ["", [Validators.required, Validators.minLength(5)]],
      priority: ["medium", Validators.required],
      status: ["pending", Validators.required],
      dueDate: ["", Validators.required]
    });
  }

  ngOnInit(): void {
    this.taskId = this.route.snapshot.paramMap.get("id");

    if (this.taskId) {
      this.isEditMode = true;
      const task = this.taskService.getTaskById(this.taskId);

      if (task) {
        const dueDateString = task.dueDate instanceof Date
          ? task.dueDate.toISOString().split("T")[0]
          : new Date(task.dueDate).toISOString().split("T")[0];

        this.form.patchValue({
          title: task.title,
          description: task.description,
          priority: task.priority,
          status: task.status,
          dueDate: dueDateString
        });
      }
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.errorMessage = "Por favor completa todos los campos correctamente";
      return;
    }

    this.loading = true;
    this.errorMessage = "";

    try {
      const formValue = this.form.value;
      const taskData = {
        title: formValue.title,
        description: formValue.description,
        priority: formValue.priority,
        status: formValue.status,
        dueDate: new Date(formValue.dueDate)
      };

      if (this.isEditMode && this.taskId) {
        this.taskService.updateTask(this.taskId, taskData);
      } else {
        this.taskService.addTask(taskData);
      }

      this.router.navigate(["/tasks"]);
    } catch (error) {
      this.errorMessage =
        "Error al guardar la tarea. Por favor intenta de nuevo.";
      console.error(error);
    } finally {
      this.loading = false;
    }
  }

  onCancel(): void {
    this.router.navigate(["/tasks"]);
  }

  get title() {
    return this.form.get("title");
  }

  get description() {
    return this.form.get("description");
  }

  get dueDate() {
    return this.form.get("dueDate");
  }

  get priority() {
    return this.form.get("priority");
  }

  get status() {
    return this.form.get("status");
  }
}
