import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';
import { Task } from '../models/task.model';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should create service', () => {
    expect(service).toBeTruthy();
  });

  it('should add a task', () => {
    const initialLength = service.getFilteredAndSortedTasks().length;

    const task: Task = {
      id: '1',
      title: 'Test',
      description: 'Desc',
      priority: 'high',
      status: 'pending',
      dueDate: new Date(),
      createdAt: new Date() // ✅ OBLIGATORIO
    };

    service.addTask(task);

    const newLength = service.getFilteredAndSortedTasks().length;

    expect(newLength).toBe(initialLength + 1);
  });

  it('should filter tasks without error', () => {
    service.setFilters({
      searchText: '',
      status: 'all',
      priority: 'all'
    });

    const tasks = service.getFilteredAndSortedTasks();

    expect(tasks).toBeDefined();
  });

  it('should change sorting', () => {
    service.setSortBy('priority');

    const tasks = service.getFilteredAndSortedTasks();

    expect(tasks).toBeDefined();
  });
});
