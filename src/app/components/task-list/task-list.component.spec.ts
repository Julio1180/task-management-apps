import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TaskListComponent } from "./task-list.component";
import { TaskService } from "../../services/task.service";
import { RouterTestingModule } from "@angular/router/testing";

describe("TaskListComponent", () => {
  let component: TaskListComponent;
  let fixture: ComponentFixture<TaskListComponent>;
  let taskService: TaskService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskListComponent, RouterTestingModule],
      providers: [TaskService]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskListComponent);
    component = fixture.componentInstance;
    taskService = TestBed.inject(TaskService);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should display task list", () => {
    const tasks = fixture.nativeElement.querySelectorAll(".task-item");
    expect(tasks.length).toBeGreaterThan(0);
  });

  it("should display all tasks initially", () => {
    const tasks = fixture.nativeElement.querySelectorAll(".task-item");
    expect(tasks.length).toBe(5);
  });

  it("should display task titles", () => {
    const taskItems = fixture.nativeElement.querySelectorAll(".task-title");
    expect(taskItems[0].textContent).toContain("Implementar login");
  });

  it("should display task priority badge", () => {
    const badges = fixture.nativeElement.querySelectorAll(".priority-badge");
    expect(badges.length).toBeGreaterThan(0);
  });

  it("should display task status badge", () => {
    const statusBadges = fixture.nativeElement.querySelectorAll(".status-badge");
    expect(statusBadges.length).toBeGreaterThan(0);
  });

  it("should have action buttons", () => {
    const buttons = fixture.nativeElement.querySelectorAll(".task-actions button");
    expect(buttons.length).toBeGreaterThan(0);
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

  it("should display empty state when no tasks match filter", () => {
    component.filters.set({
      searchText: "non-existent-task-xyz",
      status: "all",
      priority: "all"
    });
    component.onFiltersChange();
    fixture.detectChanges();

    const emptyState = fixture.nativeElement.querySelector(".empty-state");
    expect(emptyState).toBeTruthy();
  });
});
