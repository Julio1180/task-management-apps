import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TaskFormComponent } from "./task-form.component";
import { TaskService } from "../../services/task.service";
import { ActivatedRoute } from "@angular/router";
import { provideRouter } from "@angular/router";
import { routes } from "../../app.routes";
import { vi, describe, it, expect, beforeEach } from "vitest";

describe("TaskFormComponent", () => {
  let component: TaskFormComponent;
  let fixture: ComponentFixture<TaskFormComponent>;
  let taskService: TaskService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFormComponent],
      providers: [
        TaskService,
        provideRouter(routes),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => null
              }
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskFormComponent);
    component = fixture.componentInstance;
    taskService = TestBed.inject(TaskService);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should initialize empty form for new task", () => {
    expect(component.form.get("title")?.value).toBe("");
    expect(component.form.get("description")?.value).toBe("");
    expect(component.form.get("priority")?.value).toBe("medium");
    expect(component.form.get("status")?.value).toBe("pending");
  });

  it("should validate required fields", () => {
    const form = component.form;
    expect(form.valid).toBeFalsy();

    form.patchValue({
      title: "Test Task",
      description: "Test Description",
      priority: "high",
      status: "pending",
      dueDate: new Date().toISOString().split("T")[0]
    });

    expect(form.valid).toBeTruthy();
  });

  it("should validate title minLength", () => {
    const titleControl = component.form.get("title");
    titleControl?.setValue("ab");
    expect(titleControl?.hasError("minlength")).toBeTruthy();

    titleControl?.setValue("abc");
    expect(titleControl?.hasError("minlength")).toBeFalsy();
  });

  it("should validate description minLength", () => {
    const descControl = component.form.get("description");
    descControl?.setValue("test");
    expect(descControl?.hasError("minlength")).toBeTruthy();

    descControl?.setValue("test description");
    expect(descControl?.hasError("minlength")).toBeFalsy();
  });

  it("should have priority options", () => {
    const priorities = component.priorities;
    expect(priorities).toContain("low");
    expect(priorities).toContain("medium");
    expect(priorities).toContain("high");
  });

  it("should have status options", () => {
    const statuses = component.statuses;
    expect(statuses).toContain("pending");
    expect(statuses).toContain("in_progress");
    expect(statuses).toContain("done");
  });

  it("should submit form and create new task", () => {
    const spy = vi.spyOn(taskService, "addTask");

    component.form.patchValue({
      title: "New Task",
      description: "New Description",
      priority: "high",
      status: "pending",
      dueDate: new Date().toISOString().split("T")[0]
    });

    component.onSubmit();

    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  it("should update task when in edit mode", () => {
    const spy = vi.spyOn(taskService, "updateTask");

    component.isEditMode = true;
    component.taskId = "1";
    component.form.patchValue({
      title: "Updated Task",
      description: "Updated Description",
      priority: "low",
      status: "done",
      dueDate: new Date().toISOString().split("T")[0]
    });

    component.onSubmit();

    expect(spy).toHaveBeenCalledWith(
      "1",
      expect.objectContaining({
        title: "Updated Task",
        priority: "low"
      })
    );
    spy.mockRestore();
  });

  it("should show error message on invalid submit", () => {
    component.onSubmit();
    expect(component.errorMessage).toContain("Por favor completa todos los campos");
  });

  it("should clear error message on successful submit", () => {
    component.form.patchValue({
      title: "Valid Task",
      description: "Valid Description",
      priority: "medium",
      status: "pending",
      dueDate: new Date().toISOString().split("T")[0]
    });

    component.onSubmit();

    expect(component.errorMessage).toBe("");
  });

  it("should have cancel button that navigates back", () => {
    const spy = vi.spyOn(component["router"], "navigate");
    component.onCancel();
    expect(spy).toHaveBeenCalledWith(["/tasks"]);
    spy.mockRestore();
  });
});
