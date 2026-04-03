import { ComponentFixture, TestBed } from "@angular/core/testing";
import { AppHeaderComponent } from "./app-header.component";
import { RouterTestingModule } from "@angular/router/testing";

describe("AppHeaderComponent", () => {
  let component: AppHeaderComponent;
  let fixture: ComponentFixture<AppHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppHeaderComponent, RouterTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(AppHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should display the app title", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const title = compiled.querySelector("h1");
    expect(title?.textContent).toContain("Task Management App");
  });

  it("should have navigation links", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll(".nav-link");
    expect(links.length).toBe(2);
  });

  it("should have correct router links", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll("a[routerLink]");
    expect(links[0].getAttribute("routerLink")).toBe("/tasks");
    expect(links[1].getAttribute("routerLink")).toBe("/tasks/create");
  });

  it("should have primary button style on create link", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const createLink = compiled.querySelector(".btn-primary");
    expect(createLink).toBeTruthy();
    expect(createLink?.textContent).toContain("Nueva Tarea");
  });
});
