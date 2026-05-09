import { Routes } from '@angular/router';
import { TodoPageComponent } from './todo/pages/todo-page/todo-page.component';

export const routes: Routes = [
  { path: '', component: TodoPageComponent },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
