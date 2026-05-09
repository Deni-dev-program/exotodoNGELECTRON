import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { TodoItem } from '../../models/todo.model';
import { TodoItemComponent } from '../todo-item/todo-item.component';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [TodoItemComponent],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoListComponent {
  readonly todos = input.required<TodoItem[]>();
  /** Vrai si aucune tâche n’existe du tout (message vide initial). */
  readonly emptyCatalog = input(false);

  readonly toggled = output<string>();
  readonly removed = output<string>();
}
