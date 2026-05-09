import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-todo-header',
  standalone: true,
  templateUrl: './todo-header.component.html',
  styleUrl: './todo-header.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoHeaderComponent {}
