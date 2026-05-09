import { ChangeDetectionStrategy, Component, output } from '@angular/core';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  templateUrl: './todo-form.component.html',
  styleUrl: './todo-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoFormComponent {
  /** Titre saisi (trim appliqué avant émission). */
  readonly taskAdded = output<string>();

  submit(input: HTMLInputElement, event: Event): void {
    event.preventDefault();
    const title = input.value.trim();
    if (!title) return;
    this.taskAdded.emit(title);
    input.value = '';
    input.focus();
  }
}
