import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { TodoItem } from '../../models/todo.model';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoItemComponent {
  readonly todo = input.required<TodoItem>();

  readonly toggled = output<string>();
  readonly removed = output<string>();

  onToggle(): void {
    this.toggled.emit(this.todo().id);
  }

  onRemove(): void {
    this.removed.emit(this.todo().id);
  }
}
