import { TestBed } from "@angular/core/testing";
import { TaskService } from "./task.service";
import { Task } from "../models/task.model";
import { describe, it, expect, beforeEach } from "vitest";

describe("TaskService", () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  describe("getTasks", () => {
    it("should return all tasks", () => {
      const tasks = service.getTasks();
      expect(Array.isArray(tasks())).toBe(true);
      expect(tasks().length).toBe(5);
    });
  });

  describe("getTaskById", () => {
    it("should return a task by id", () => {
      const task = service.getTaskById("1");
      expect(task).toBeDefined();
      expect(task?.title).toBe("Implementar login");
    });

    it("should return undefined for non-existent id", () => {
      const task = service.getTaskById("999");
      expect(task).toBeUndefined();
    });
  });

  describe("addTask", () => {
    it("should add a new task", () => {
      const initialCount = service.getTasks()().length;
      const newTask = service.addTask({
        title: "Nueva tarea",
        description: "Descripción de prueba",
        priority: "medium",
        status: "pending",
        dueDate: new Date("2026-05-01")
      });

      expect(newTask.id).toBeDefined();
      expect(newTask.createdAt).toBeDefined();
      expect(service.getTasks()().length).toBe(initialCount + 1);
    });

    it("should validate task data", () => {
      const newTask = service.addTask({
        title: "Test",
        description: "Test description",
        priority: "high",
        status: "in_progress",
        dueDate: new Date()
      });

      const retrieved = service.getTaskById(newTask.id);
      expect(retrieved?.title).toBe("Test");
      expect(retrieved?.priority).toBe("high");
    });
  });

  describe("updateTask", () => {
    it("should update an existing task", () => {
      const updated = service.updateTask("1", {
        status: "done",
        title: "Updated Title"
      });

      expect(updated?.status).toBe("done");
      expect(updated?.title).toBe("Updated Title");
    });

    it("should return undefined for non-existent id", () => {
      const updated = service.updateTask("999", { status: "done" });
      expect(updated).toBeUndefined();
    });
  });

  describe("deleteTask", () => {
    it("should delete a task", () => {
      const initialCount = service.getTasks()().length;
      service.deleteTask("1");
      expect(service.getTasks()().length).toBe(initialCount - 1);
      expect(service.getTaskById("1")).toBeUndefined();
    });
  });

  describe("getFilteredAndSortedTasks", () => {
    it("should filter by search text", () => {
      service.setFilters({ searchText: "login" });
      const filtered = service.getFilteredAndSortedTasks();
      expect(filtered.length).toBeGreaterThan(0);
      expect(filtered[0].title).toContain("login");
    });

    it("should filter by status", () => {
      service.setFilters({ status: "done" });
      const filtered = service.getFilteredAndSortedTasks();
      filtered.forEach((task) => {
        expect(task.status).toBe("done");
      });
    });

    it("should filter by priority", () => {
      service.setFilters({ priority: "high" });
      const filtered = service.getFilteredAndSortedTasks();
      filtered.forEach((task) => {
        expect(task.priority).toBe("high");
      });
    });

    it("should sort by due date", () => {
      service.setFilters({ status: "all", priority: "all", searchText: "" });
      service.setSortBy("dueDate");
      const sorted = service.getFilteredAndSortedTasks();

      for (let i = 0; i < sorted.length - 1; i++) {
        expect(new Date(sorted[i].dueDate).getTime()).toBeLessThanOrEqual(
          new Date(sorted[i + 1].dueDate).getTime()
        );
      }
    });

    it("should sort by priority", () => {
      service.setFilters({ status: "all", priority: "all", searchText: "" });
      service.setSortBy("priority");
      const sorted = service.getFilteredAndSortedTasks();

      const priorityOrder: Record<string, number> = { high: 3, medium: 2, low: 1 };
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(priorityOrder[sorted[i].priority]).toBeGreaterThanOrEqual(
          priorityOrder[sorted[i + 1].priority]
        );
      }
    });
  });

  describe("getTasksSummary", () => {
    it("should return correct summary", () => {
      const summary = service.getTasksSummary();
      expect(summary.total).toBe(5);
      expect(summary.pending).toBeGreaterThan(0);
      expect(summary.completed).toBeGreaterThan(0);
      expect(summary.overdue).toBeGreaterThanOrEqual(0);
    });
  });

  describe("setFilters", () => {
    it("should update filters", () => {
      service.setFilters({
        searchText: "test",
        status: "pending",
        priority: "high"
      });

      const filters = service.getFilters();
      expect(filters().searchText).toBe("test");
      expect(filters().status).toBe("pending");
      expect(filters().priority).toBe("high");
    });
  });

  describe("setSortBy", () => {
    it("should update sort order", () => {
      service.setSortBy("priority");
      expect(service.getSortBy()()).toBe("priority");
    });
  });
});
