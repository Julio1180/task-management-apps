import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TaskDetailComponent } from "./task-detail.component";
import { TaskService } from "../../services/task.service";
import { RouterTestingModule } from "@angular/router/testing";
import { ActivatedRoute } from "@angular/router";
import { of } from "rxjs";

describe("TaskDetailComponent", () => {
  let component: TaskDetailComponent;
  let fixture: ComponentFixture<TaskDetailComponent>;
  let taskService: TaskService;
  let activatedRoute: ActivatedRoute;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskDetailComponent, RouterTestingModule],
      providers: [
        TaskService,
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of({ get: (key: string) => (key === "id" ? "1" : null) })
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskDetailComponent);
    component = fixture.componentInstance;
    taskService = TestBed.inject(TaskService);
    activatedRoute = TestBed.inject(ActivatedRoute);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should load task on init", (done) => {
    component.ngOnInit();
    fixture.detectChanges();

    setTimeout(() => {
      expect(component.taskId()).toBe("1");
      expect(component.task()).toBeDefined();
      done();
    }, 100);
  });

  it("should display task title", (done) => {
    component.ngOnInit();
    fixture.detectChanges();

    setTimeout(() => {
      const compiled = fixture.nativeElement as HTMLElement;
      const title = compiled.querySelector(".task-detail-title");
      expect(title?.textContent).toContain("Implementar login");
      done();
    }, 100);
  });

  it("should display task description", (done) => {
    component.ngOnInit();
    fixture.detectChanges();

    setTimeout(() => {
      const compiled = fixture.nativeElement as HTMLElement;
      const description = compiled.querySelector(".task-description");
      expect(description?.textContent).toContain("Crear sistema de autenticación");
      done();
    }, 100);
  });

  it("should display task priority", (done) => {
    component.ngOnInit();
    fixture.detectChanges();

    setTimeout(() => {
      const compiled = fixture.nativeElement as HTMLElement;
      const priority = compiled.querySelector(".priority-badge");
      expect(priority).toBeTruthy();
      done();
    }, 100);
  });

  it("should display task status", (done) => {
    component.ngOnInit();
    fixture.detectChanges();

    setTimeout(() => {
      const compiled = fixture.nativeElement as HTMLElement;
      const status = compiled.querySelector(".status-badge");
      expect(status).toBeTruthy();
      done();
    }, 100);
  });

  it("should display task due date", (done) => {
    component.ngOnInit();
    fixture.detectChanges();

    setTimeout(() => {
      const compiled = fixture.nativeElement as HTMLElement;
      const dueDate = compiled.querySelector(".due-date");
      expect(dueDate).toBeTruthy();
      done();
    }, 100);
  });

  it("should display edit button", (done) => {
    component.ngOnInit();
    fixture.detectChanges();

    setTimeout(() => {
      const compiled = fixture.nativeElement as HTMLElement;
      const editButton = compiled.querySelector(".btn-edit");
      expect(editButton).toBeTruthy();
      done();
    }, 100);
  });

  it("should display delete button", (done) => {
    component.ngOnInit();
    fixture.detectChanges();

    setTimeout(() => {
      const compiled = fixture.nativeElement as HTMLElement;
      const deleteButton = compiled.querySelector(".btn-delete");
      expect(deleteButton).toBeTruthy();
      done();
    }, 100);
  });

  it("should display back button", (done) => {
    component.ngOnInit();
    fixture.detectChanges();

    setTimeout(() => {
      const compiled = fixture.nativeElement as HTMLElement;
      const backButton = compiled.querySelector(".btn-back");
      expect(backButton).toBeTruthy();
      done();
    }, 100);
  });

  it("should navigate to edit when editTask called", () => {
    spyOn(component["router"], "navigate");
    component.taskId.set("1");
    component.editTask();

    expect(component["router"].navigate).toHaveBeenCalledWith([
      "/tasks",
      "1",
      "edit"
    ]);
  });

  it("should delete task and navigate back", () => {
    spyOn(taskService, "deleteTask");
    spyOn(component["router"], "navigate");
    spyOn(window, "confirm").and.returnValue(true);

    component.taskId.set("1");
    component.deleteTask();

    expect(taskService.deleteTask).toHaveBeenCalledWith("1");
    expect(component["router"].navigate).toHaveBeenCalledWith(["/tasks"]);
  });

  it("should not delete task if user cancels", () => {
    spyOn(taskService, "deleteTask");
    spyOn(window, "confirm").and.returnValue(false);

    component.taskId.set("1");
    component.deleteTask();

    expect(taskService.deleteTask).not.toHaveBeenCalled();
  });

  it("should navigate back to list", () => {
    spyOn(component["router"], "navigate");
    component.goBack();

    expect(component["router"].navigate).toHaveBeenCalledWith(["/tasks"]);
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
    expect(formatted).toContain("15");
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

  it("should handle undefined task", (done) => {
    const mockActivatedRoute = TestBed.inject(ActivatedRoute);
    (mockActivatedRoute.paramMap as any) = of({
      get: () => "999"
    });

    component.ngOnInit();
    fixture.detectChanges();

    setTimeout(() => {
      expect(component.task()).toBeUndefined();
      done();
    }, 100);
  });
});
