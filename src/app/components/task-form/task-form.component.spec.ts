import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TaskFormComponent } from "./task-form.component";
import { TaskService } from "../../services/task.service";
import { RouterTestingModule } from "@angular/router/testing";
import { ActivatedRoute } from "@angular/router";
import { of } from "rxjs";

describe("TaskFormComponent", () => {
  let component: TaskFormComponent;
  let fixture: ComponentFixture<TaskFormComponent>;
  let taskService: TaskService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFormComponent, RouterTestingModule],
      providers: [
        TaskService,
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
    spyOn(taskService, "addTask").and.callThrough();

    component.form.patchValue({
      title: "New Task",
      description: "New Description",
      priority: "high",
      status: "pending",
      dueDate: new Date().toISOString().split("T")[0]
    });

    component.onSubmit();

    expect(taskService.addTask).toHaveBeenCalled();
  });

  it("should update task when in edit mode", () => {
    spyOn(taskService, "updateTask").and.callThrough();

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

    expect(taskService.updateTask).toHaveBeenCalledWith(
      "1",
      jasmine.objectContaining({
        title: "Updated Task",
        priority: "low"
      })
    );
  });

  it("should populate form when loading existing task in ngOnInit", () => {
    const mockActivatedRoute = TestBed.inject(ActivatedRoute);
    (mockActivatedRoute.snapshot.paramMap.get as jasmine.Spy).and.returnValue("1");

    component.ngOnInit();

    expect(component.isEditMode).toBeTruthy();
    expect(component.taskId).toBe("1");
  });

  it("should display form fields", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const titleInput = compiled.querySelector("input[name='title']");
    const descriptionInput = compiled.querySelector("textarea[name='description']");
    const prioritySelect = compiled.querySelector("select[name='priority']");
    const statusSelect = compiled.querySelector("select[name='status']");

    expect(titleInput).toBeTruthy();
    expect(descriptionInput).toBeTruthy();
    expect(prioritySelect).toBeTruthy();
    expect(statusSelect).toBeTruthy();
  });

  it("should have submit button", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const submitButton = compiled.querySelector("button[type='submit']");
    expect(submitButton).toBeTruthy();
  });

  it("should disable submit button when form is invalid", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const submitButton = compiled.querySelector(
      "button[type='submit']"
    ) as HTMLButtonElement;

    expect(submitButton.disabled).toBeTruthy();

    component.form.patchValue({
      title: "Test Task",
      description: "Test Description",
      priority: "high",
      status: "pending",
      dueDate: new Date().toISOString().split("T")[0]
    });
    fixture.detectChanges();

    expect(submitButton.disabled).toBeFalsy();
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
    spyOn(component["router"], "navigate");
    component.onCancel();
    expect(component["router"].navigate).toHaveBeenCalledWith(["/tasks"]);
  });
});
