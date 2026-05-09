import { TestBed } from '@angular/core/testing';
import { TodoService } from './todo.service';

describe('TodoService', () => {
  const key = 'todolistangular-todos';

  beforeEach(() => {
    localStorage.removeItem(key);
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    localStorage.removeItem(key);
  });

  it('should add and toggle a task', () => {
    const service = TestBed.inject(TodoService);
    expect(service.todos().length).toBe(0);
    service.add('Acheter du pain');
    expect(service.todos().length).toBe(1);
    const id = service.todos()[0].id;
    expect(service.todos()[0].done).toBe(false);
    service.toggle(id);
    expect(service.todos()[0].done).toBe(true);
  });

  it('should filter active tasks', () => {
    const service = TestBed.inject(TodoService);
    service.add('a');
    service.add('b');
    const [id0] = service.todos().map((t) => t.id);
    service.toggle(id0);
    service.setFilter('active');
    expect(service.filtered().length).toBe(1);
    expect(service.filtered()[0].title).toBe('b');
  });
});
