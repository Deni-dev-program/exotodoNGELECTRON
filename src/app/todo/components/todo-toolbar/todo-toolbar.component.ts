import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { TodoFilter } from '../../models/todo.model';

@Component({
  selector: 'app-todo-toolbar',
  standalone: true,
  templateUrl: './todo-toolbar.component.html',
  styleUrl: './todo-toolbar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoToolbarComponent {
  readonly remainingCount = input.required<number>();
  readonly activeFilter = input.required<TodoFilter>();
  readonly hasCompleted = input.required<boolean>();

  readonly filterChange = output<TodoFilter>();
  readonly clearCompleted = output<void>();

  selectFilter(filter: TodoFilter): void {
    this.filterChange.emit(filter);
  }

  onClearCompleted(): void {
    this.clearCompleted.emit();
  }
}
