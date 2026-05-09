import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoPageComponent } from './todo-page.component';
import { TodoService } from '../../services/todo.service';

describe('TodoPageComponent', () => {
  let fixture: ComponentFixture<TodoPageComponent>;

  beforeEach(async () => {
    localStorage.removeItem('todolistangular-todos');
    await TestBed.configureTestingModule({
      imports: [TodoPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoPageComponent);
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.removeItem('todolistangular-todos');
  });

  it('should render header', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Ma todolist');
  });

  it('should use TodoService', () => {
    const service = TestBed.inject(TodoService);
    service.add('test');
    fixture.detectChanges();
    expect(compiledText(fixture)).toContain('test');
  });
});

function compiledText(fixture: ComponentFixture<TodoPageComponent>): string {
  return (fixture.nativeElement as HTMLElement).textContent ?? '';
}
