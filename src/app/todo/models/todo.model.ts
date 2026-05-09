export interface TodoItem {
  id: string;
  title: string;
  done: boolean;
}

export type TodoFilter = 'all' | 'active' | 'done';
