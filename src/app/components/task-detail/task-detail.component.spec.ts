import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TaskDetailComponent } from "./task-detail.component";
import { TaskService } from "../../services/task.service";
import { ActivatedRoute } from "@angular/router";
import { of } from "rxjs";
import { vi, describe, it, expect, beforeEach } from "vitest";

describe("TaskDetailComponent", () => {
  let component: TaskDetailComponent;
  let fixture: ComponentFixture<TaskDetailComponent>;
  let taskService: TaskService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskDetailComponent],
      providers: [
        TaskService,
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(new Map([["id", "1"]]))
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskDetailComponent);
    component = fixture.componentInstance;
    taskService = TestBed.inject(TaskService);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should load task on init", () => {
    component.ngOnInit();
    fixture.detectChanges();

    expect(component.taskId()).toBe("1");
    expect(component.task()).toBeDefined();
  });

  it("should have task data", () => {
    component.ngOnInit();
    fixture.detectChanges();

    const task = component.task();
    expect(task?.id).toBe("1");
    expect(task?.title).toBe("Implementar login");
  });

  it("should return correct status label", () => {
    expect(component.getStatusLabel("pending")).toBe("pending");
    expect(component.getStatusLabel("in_progress")).toBe("in progress");
    expect(component.getStatusLabel("done")).toBe("done");
  });

  it("should format date correctly", () => {
    const date = new Date("2026-04-15");
    const formatted = component.formatDate(date);
    expect(formatted).toContain("2026");
  });

  it("should detect overdue tasks", () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 1);
    expect(component.isOverdue(pastDate)).toBeTruthy();

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    expect(component.isOverdue(futureDate)).toBeFalsy();
  });

  it("should return correct status icons", () => {
    expect(component.getStatusIcon("pending")).toBe("⭕");
    expect(component.getStatusIcon("in_progress")).toBe("🔄");
    expect(component.getStatusIcon("done")).toBe("✅");
  });

  it("should return correct priority icons", () => {
    expect(component.getPriorityIcon("low")).toBe("📍");
    expect(component.getPriorityIcon("medium")).toBe("🔷");
    expect(component.getPriorityIcon("high")).toBe("🔴");
  });

  it("should navigate back", () => {
    const spy = vi.spyOn(component["router"], "navigate");
    component.goBack();
    expect(spy).toHaveBeenCalledWith(["/tasks"]);
  });

  it("should edit task", () => {
    const spy = vi.spyOn(component["router"], "navigate");
    component.taskId.set("1");
    component.editTask();
    expect(spy).toHaveBeenCalledWith(["/tasks", "1", "edit"]);
  });

  it("should delete task with confirmation", () => {
    const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(true);
    const deleteTaskSpy = vi.spyOn(taskService, "deleteTask");
    const navigateSpy = vi.spyOn(component["router"], "navigate");

    component.taskId.set("1");
    component.deleteTask();

    expect(deleteTaskSpy).toHaveBeenCalledWith("1");
    expect(navigateSpy).toHaveBeenCalledWith(["/tasks"]);

    confirmSpy.mockRestore();
    deleteTaskSpy.mockRestore();
    navigateSpy.mockRestore();
  });

  it("should not delete task if user cancels", () => {
    const confirmSpy = vi.spyOn(window, "confirm").mockReturnValue(false);
    const deleteTaskSpy = vi.spyOn(taskService, "deleteTask");

    component.taskId.set("1");
    component.deleteTask();

    expect(deleteTaskSpy).not.toHaveBeenCalled();

    confirmSpy.mockRestore();
    deleteTaskSpy.mockRestore();
  });
});


