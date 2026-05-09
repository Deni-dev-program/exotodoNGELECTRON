/** Todo tel que renvoyé par le processus principal Electron (IPC). */
export interface ElectronTodo {
  id: number;
  text: string;
  done: boolean;
}

export interface ElectronApi {
  getTodos: () => Promise<ElectronTodo[]>;
  addTodo: (text: string) => Promise<ElectronTodo | null>;
  toggleTodo: (id: number) => Promise<ElectronTodo>;
  deleteTodo: (id: number) => Promise<void>;
  clearCompleted: () => Promise<void>;
}

declare global {
  interface Window {
    /** Présent uniquement lorsque l’app tourne dans Electron (preload). */
    api?: ElectronApi;
  }
}

export {};
