import { ComponentFixture, TestBed } from "@angular/core/testing";
import { App } from "./app";
import { provideRouter } from "@angular/router";
import { routes } from "./app.routes";

describe("AppComponent", () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)]
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create the app component", () => {
    expect(component).toBeTruthy();
  });

  it("should have router outlet", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const routerOutlet = compiled.querySelector("router-outlet");
    expect(routerOutlet).toBeTruthy();
  });

  it("should render header component", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const header = compiled.querySelector("app-header");
    expect(header).toBeTruthy();
  });

  it("should have title property", () => {
    expect(component["title"]()).toBe("task-management-app");
  });
});
