import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TaskListComponent } from "./task-list.component";
import { TaskService } from "../../services/task.service";
import { provideRouter } from "@angular/router";
import { routes } from "../../app.routes";
import { vi, describe, it, expect, beforeEach } from "vitest";

describe("TaskListComponent", () => {
  let component: TaskListComponent;
  let fixture: ComponentFixture<TaskListComponent>;
  let taskService: TaskService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskListComponent],
      providers: [TaskService, provideRouter(routes)]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskListComponent);
    component = fixture.componentInstance;
    taskService = TestBed.inject(TaskService);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should have initial tasks", () => {
    const tasks = component.tasks();
    expect(tasks.length).toBe(5);
  });

  it("should filter tasks by search text", () => {
    component.filters.set({
      searchText: "login",
      status: "all",
      priority: "all"
    });
    component.onFiltersChange();
    fixture.detectChanges();

    const tasks = component.tasks();
    expect(tasks.length).toBe(1);
    expect(tasks[0].title).toContain("login");
  });

  it("should filter tasks by status", () => {
    component.filters.set({
      searchText: "",
      status: "done",
      priority: "all"
    });
    component.onFiltersChange();
    fixture.detectChanges();

    const tasks = component.tasks();
    tasks.forEach((task) => {
      expect(task.status).toBe("done");
    });
  });

  it("should filter tasks by priority", () => {
    component.filters.set({
      searchText: "",
      status: "all",
      priority: "high"
    });
    component.onFiltersChange();
    fixture.detectChanges();

    const tasks = component.tasks();
    tasks.forEach((task) => {
      expect(task.priority).toBe("high");
    });
  });

  it("should sort tasks by due date", () => {
    component.onSortChange("dueDate");
    fixture.detectChanges();

    const tasks = component.tasks();
    for (let i = 0; i < tasks.length - 1; i++) {
      expect(new Date(tasks[i].dueDate).getTime())
        .toBeLessThanOrEqual(new Date(tasks[i + 1].dueDate).getTime());
    }
  });

  it("should sort tasks by priority", () => {
    component.onSortChange("priority");
    fixture.detectChanges();

    const tasks = component.tasks();
    const priorityOrder: Record<string, number> = { high: 3, medium: 2, low: 1 };
    for (let i = 0; i < tasks.length - 1; i++) {
      expect(priorityOrder[tasks[i].priority])
        .toBeGreaterThanOrEqual(priorityOrder[tasks[i + 1].priority]);
    }
  });

  it("should track by id for performance", () => {
    const task = { id: "1" };
    expect(component.trackById(0, task)).toBe("1");
  });

  it("should clear filters", () => {
    component.filters.set({
      searchText: "test",
      status: "pending",
      priority: "high"
    });
    component.onFiltersChange();

    component.clearFilters();

    expect(component.filters().searchText).toBe("");
    expect(component.filters().status).toBe("all");
    expect(component.filters().priority).toBe("all");
  });

  it("should have correct task count after clearing filters", () => {
    component.clearFilters();
    fixture.detectChanges();

    const tasks = component.tasks();
    expect(tasks.length).toBe(5);
  });

  it("should return empty tasks when filter has no matches", () => {
    component.filters.set({
      searchText: "non-existent-task-xyz-123",
      status: "all",
      priority: "all"
    });
    component.onFiltersChange();
    fixture.detectChanges();

    const tasks = component.tasks();
    expect(tasks.length).toBe(0);
  });
});


