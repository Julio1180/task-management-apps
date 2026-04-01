import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TaskFilter, TaskSort } from '../../models/task.model';
import { TaskSummaryComponent } from '../task-summary/task-summary.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TaskSummaryComponent],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {
  private taskService = inject(TaskService);
  private router = inject(Router);

  filters = signal<TaskFilter>(this.taskService.getFilters()());
  sortBy = signal<TaskSort>(this.taskService.getSortBy()());

  tasks = computed(() => this.taskService.getFilteredAndSortedTasks());

  onFiltersChange(): void {
    this.taskService.setFilters(this.filters());
  }

  onSortChange(sort: TaskSort): void {
    this.sortBy.set(sort);
    this.taskService.setSortBy(sort);
  }

  clearFilters(): void {
    const reset: TaskFilter = {
      searchText: '',
      status: 'all',
      priority: 'all'
    };

    this.filters.set(reset);
    this.taskService.setFilters(reset);

    // 🔥 fuerza reload de la lista
    this.router.navigate(['/tasks']);
  }

  // 🔥 navegación manual (opcional pero PRO)
  goToDetail(id: string) {
    this.router.navigate(['/tasks', id]);
  }

  goToEdit(id: string) {
    this.router.navigate(['/tasks', id, 'edit']);
  }

  trackById(_index: number, task: { id: string }) {
    return task.id;
  }
}
