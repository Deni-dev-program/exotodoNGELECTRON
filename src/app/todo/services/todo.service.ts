import { computed, effect, Injectable, signal } from '@angular/core';
import type { ElectronTodo } from '../../../types/electron';
import type { TodoFilter, TodoItem } from '../models/todo.model';
import { ElectronService } from './electron.service';

const STORAGE_KEY = 'todolistangular-todos';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly _todos = signal<TodoItem[]>([]);
  private readonly _filter = signal<TodoFilter>('all');

  readonly todos = this._todos.asReadonly();
  readonly filter = this._filter.asReadonly();

  readonly filtered = computed(() => {
    const list = this._todos();
    switch (this._filter()) {
      case 'active':
        return list.filter((t) => !t.done);
      case 'done':
        return list.filter((t) => t.done);
      default:
        return list;
    }
  });

  readonly remainingCount = computed(
    () => this._todos().filter((t) => !t.done).length,
  );

  readonly hasCompleted = computed(() => this._todos().some((t) => t.done));

  constructor(private readonly electron: ElectronService) {
    if (this.electron.isElectron()) {
      void this.refreshFromElectron();
    } else {
      this._todos.set(this.loadFromStorage());
      effect(() => {
        const data = this._todos();
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch {
          /* quota / navigation privée */
        }
      });
    }
  }

  setFilter(filter: TodoFilter): void {
    this._filter.set(filter);
  }

  add(title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return;
    if (this.electron.isElectron()) {
      void this.addElectron(trimmed);
    } else {
      this._todos.update((list) => [
        ...list,
        { id: crypto.randomUUID(), title: trimmed, done: false },
      ]);
    }
  }

  toggle(id: string): void {
    if (this.electron.isElectron()) {
      void this.toggleElectron(id);
    } else {
      this._todos.update((list) =>
        list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
      );
    }
  }

  remove(id: string): void {
    if (this.electron.isElectron()) {
      void this.removeElectron(id);
    } else {
      this._todos.update((list) => list.filter((t) => t.id !== id));
    }
  }

  clearCompleted(): void {
    if (this.electron.isElectron()) {
      void this.clearCompletedElectron();
    } else {
      this._todos.update((list) => list.filter((t) => !t.done));
    }
  }

  private async refreshFromElectron(): Promise<void> {
    try {
      const list = await this.electron.getApi().getTodos();
      this._todos.set(list.map((t) => this.fromElectron(t)));
    } catch {
      this._todos.set([]);
    }
  }

  private async addElectron(text: string): Promise<void> {
    const created = await this.electron.getApi().addTodo(text);
    if (created) {
      await this.refreshFromElectron();
    }
  }

  private async toggleElectron(id: string): Promise<void> {
    const num = Number(id);
    if (Number.isNaN(num)) return;
    await this.electron.getApi().toggleTodo(num);
    await this.refreshFromElectron();
  }

  private async removeElectron(id: string): Promise<void> {
    const num = Number(id);
    if (Number.isNaN(num)) return;
    await this.electron.getApi().deleteTodo(num);
    await this.refreshFromElectron();
  }

  private async clearCompletedElectron(): Promise<void> {
    await this.electron.getApi().clearCompleted();
    await this.refreshFromElectron();
  }

  private fromElectron(t: ElectronTodo): TodoItem {
    return { id: String(t.id), title: t.text, done: t.done };
  }

  private loadFromStorage(): TodoItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(
          (x): x is TodoItem =>
            x != null &&
            typeof x === 'object' &&
            'id' in x &&
            'title' in x &&
            'done' in x &&
            typeof (x as TodoItem).id === 'string' &&
            typeof (x as TodoItem).title === 'string' &&
            typeof (x as TodoItem).done === 'boolean',
        )
        .map((t) => ({ id: t.id, title: t.title, done: t.done }));
    } catch {
      return [];
    }
  }
}
