import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TaskSummaryComponent } from "./task-summary.component";
import { TaskService } from "../../services/task.service";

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

  it("should display correct total tasks count", () => {
    const summary = component.summary();
    expect(summary.total).toBe(5);
  });

  it("should display pending tasks count", () => {
    const summary = component.summary();
    expect(summary.pending).toBeGreaterThan(0);
  });

  it("should display completed tasks count", () => {
    const summary = component.summary();
    expect(summary.completed).toBeGreaterThan(0);
  });

  it("should update summary when tasks change", () => {
    const initialSummary = component.summary();
    const initialTotal = initialSummary.total;

    taskService.addTask({
      title: "New Task",
      description: "Test",
      priority: "low",
      status: "pending",
      dueDate: new Date()
    });

    const updatedSummary = component.summary();
    expect(updatedSummary.total).toBe(initialTotal + 1);
  });

  it("should display summary icons", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const icons = compiled.querySelectorAll(".summary-icon");
    expect(icons.length).toBe(4);
  });

  it("should display summary labels", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const labels = compiled.querySelectorAll(".summary-label");
    expect(labels.length).toBe(4);
    expect(labels[0].textContent).toContain("Total de tareas");
    expect(labels[1].textContent).toContain("Pendientes");
    expect(labels[2].textContent).toContain("Completadas");
    expect(labels[3].textContent).toContain("Vencidas");
  });
});
