import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskListComponent } from './task-list.component';
import { TaskService } from '../../services/task.service';
import { provideRouter } from '@angular/router';
import { TaskFilter } from '../../models/task.model';

describe('TaskListComponent', () => {
  let component: TaskListComponent;
  let fixture: ComponentFixture<TaskListComponent>;
  let service: jasmine.SpyObj<TaskService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('TaskService', [
      'getFilteredAndSortedTasks',
      'setFilters',
      'setSortBy'
    ]);

    await TestBed.configureTestingModule({
      imports: [TaskListComponent],
      providers: [
        provideRouter([]),
        { provide: TaskService, useValue: spy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskListComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(TaskService) as jasmine.SpyObj<TaskService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call setFilters', () => {
    const filters: TaskFilter = {
      searchText: '',
      status: 'all',
      priority: 'all'
    };

    component.onFiltersChange(); // 👈 asegúrate de que usa filters internamente

    expect(service.setFilters).toHaveBeenCalled();
  });

  it('should call setSortBy', () => {
    component.onSortChange('priority');

    expect(service.setSortBy).toHaveBeenCalledWith('priority');
  });
});
