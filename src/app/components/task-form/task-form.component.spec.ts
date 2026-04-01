import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskFormComponent } from './task-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';

describe('TaskFormComponent', () => {
  let component: TaskFormComponent;
  let fixture: ComponentFixture<TaskFormComponent>;
  let service: jasmine.SpyObj<TaskService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('TaskService', ['addTask']);

    await TestBed.configureTestingModule({
      imports: [TaskFormComponent, ReactiveFormsModule],
      providers: [{ provide: TaskService, useValue: spy }]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskFormComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(TaskService) as jasmine.SpyObj<TaskService>;
  });

  it('should create form', () => {
    expect(component.form).toBeDefined();
  });

  it('should be invalid when empty', () => {
    expect(component.form.invalid).toBeTrue();
  });

  it('should call addTask on valid submit', () => {
    component.form.setValue({
      title: 'Task',
      description: 'Desc',
      priority: 'high',
      status: 'pending',
      dueDate: new Date()
    });

    component.onSubmit();

    expect(service.addTask).toHaveBeenCalled();
  });
});
