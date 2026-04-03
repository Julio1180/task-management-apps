import { routes } from "./app.routes";
import { TaskListComponent } from "./components/task-list/task-list.component";
import { TaskFormComponent } from "./components/task-form/task-form.component";
import { TaskDetailComponent } from "./components/task-detail/task-detail.component";

describe("App Routes", () => {
  it("should have correct number of routes", () => {
    expect(routes.length).toBe(5);
  });

  it("should redirect empty path to tasks", () => {
    const emptyRoute = routes.find((r) => r.path === "");
    expect(emptyRoute?.redirectTo).toBe("tasks");
    expect(emptyRoute?.pathMatch).toBe("full");
  });

  it("should have tasks list route", () => {
    const tasksRoute = routes.find((r) => r.path === "tasks");
    expect(tasksRoute?.component).toBe(TaskListComponent);
  });

  it("should have create task route", () => {
    const createRoute = routes.find((r) => r.path === "tasks/create");
    expect(createRoute?.component).toBe(TaskFormComponent);
  });

  it("should have task detail route with id parameter", () => {
    const detailRoute = routes.find((r) => r.path === "tasks/:id");
    expect(detailRoute?.component).toBe(TaskDetailComponent);
  });

  it("should have edit task route with id parameter", () => {
    const editRoute = routes.find((r) => r.path === "tasks/:id/edit");
    expect(editRoute?.component).toBe(TaskFormComponent);
  });
});
