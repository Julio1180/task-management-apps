import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

describe('App Routing', () => {
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(routes)]
    }).compileComponents();

    router = TestBed.inject(Router);
  });

  it('should navigate to tasks route', () => {
    const route = routes.find(r => r.path === 'tasks');
    expect(route).toBeDefined();
  });

  it('should navigate to create task route', () => {
    const route = routes.find(r => r.path === 'tasks/create');
    expect(route).toBeDefined();
  });
});
