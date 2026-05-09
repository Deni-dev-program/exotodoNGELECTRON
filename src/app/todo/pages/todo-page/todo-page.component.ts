import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TodoFormComponent } from '../../components/todo-form/todo-form.component';
import { TodoHeaderComponent } from '../../components/todo-header/todo-header.component';
import { TodoListComponent } from '../../components/todo-list/todo-list.component';
import { TodoToolbarComponent } from '../../components/todo-toolbar/todo-toolbar.component';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-page',
  standalone: true,
  imports: [
    TodoHeaderComponent,
    TodoFormComponent,
    TodoListComponent,
    TodoToolbarComponent,
  ],
  templateUrl: './todo-page.component.html',
  styleUrl: './todo-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoPageComponent {
  protected readonly todoService = inject(TodoService);
}
