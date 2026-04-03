
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TaskSummaryComponent } from "./task-summary.component";
import { TaskService } from "../../services/task.service";
import { vi, describe, it, expect, beforeEach } from "vitest";

describe("TaskSummaryComponent", () => {
  let component: TaskSummaryComponent;
  let fixture: ComponentFixture<TaskSummaryComponent>;
  let taskService: TaskService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskSummaryComponent],
      providers: [TaskService]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskSummaryComponent);
    component = fixture.componentInstance;
    taskService = TestBed.inject(TaskService);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should display summary cards", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll(".summary-card");
    expect(cards.length).toBe(4);
  });

  it("should display total tasks count", () => {
    const summary = taskService.getTasksSummary();
    expect(summary.total).toBe(5);
  });

  it("should display pending tasks count", () => {
    const summary = taskService.getTasksSummary();
    expect(summary.pending).toBeGreaterThan(0);
  });

  it("should display completed tasks count", () => {
    const summary = taskService.getTasksSummary();
    expect(summary.completed).toBeGreaterThan(0);
  });

  it("should display overdue tasks count", () => {
    const summary = taskService.getTasksSummary();
    expect(summary.overdue).toBeGreaterThanOrEqual(0);
  });

  it("should update summary when task is added", () => {
    const initialSummary = taskService.getTasksSummary();
    const initialTotal = initialSummary.total;

    taskService.addTask({
      title: "New Task",
      description: "Test description",
      priority: "low",
      status: "pending",
      dueDate: new Date()
    });

    const updatedSummary = taskService.getTasksSummary();
    expect(updatedSummary.total).toBe(initialTotal + 1);
  });

  it("should update summary when task is deleted", () => {
    const initialSummary = taskService.getTasksSummary();
    const initialTotal = initialSummary.total;

    taskService.deleteTask("3");

    const updatedSummary = taskService.getTasksSummary();
    expect(updatedSummary.total).toBe(initialTotal - 1);
  });

  it("should update pending and completed counts when task status changes", () => {
    const initialSummary = taskService.getTasksSummary();
    const initialPending = initialSummary.pending;
    const initialCompleted = initialSummary.completed;

    // Encuentra una tarea pending y cámbiala a done
    const pendingTask = taskService.getTasks()().find(t => t.status === "pending");
    if (pendingTask) {
      taskService.updateTask(pendingTask.id, { status: "done" });
    }

    const updatedSummary = taskService.getTasksSummary();
    expect(updatedSummary.pending).toBe(initialPending - 1);
    expect(updatedSummary.completed).toBe(initialCompleted + 1);
  });

  it("should display summary icons", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const icons = compiled.querySelectorAll(".summary-icon");
    expect(icons.length).toBeGreaterThan(0);
  });

  it("should display summary labels", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const labels = compiled.querySelectorAll(".summary-label");
    expect(labels.length).toBeGreaterThan(0);
  });

  it("should display numeric values in summary", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const values = compiled.querySelectorAll(".summary-value");
    expect(values.length).toBeGreaterThan(0);
    values.forEach((value) => {
      expect(value.textContent?.match(/^\d+$/)).toBeTruthy();
    });
  });

  it("should correctly count tasks by status", () => {
    const summary = taskService.getTasksSummary();
    const allTasks = taskService.getTasks()();

    const pendingTasks = allTasks.filter(t => t.status === "pending").length;
    const doneTasks = allTasks.filter(t => t.status === "done").length;

    expect(summary.pending).toBe(pendingTasks);
    expect(summary.completed).toBe(doneTasks);
  });
});
