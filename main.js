const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const TACHES_PATH = path.join(__dirname, 'taches.json');

function readTodos() {
  try {
    const raw = fs.readFileSync(TACHES_PATH, 'utf8');
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeTodos(todos) {
  fs.writeFileSync(TACHES_PATH, JSON.stringify(todos, null, 2), 'utf8');
}

function ensureTachesFile() {
  if (!fs.existsSync(TACHES_PATH)) {
    writeTodos([]);
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 960,
    height: 720,
    webPreferences: {
      preload: path.join(__dirname, 'preload', 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const indexHtml = path.join(
    __dirname,
    'dist',
    'todolistangular',
    'browser',
    'index.html',
  );
  win.loadFile(indexHtml);
}

app.whenReady().then(() => {
  ensureTachesFile();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

ipcMain.handle('get-todos', () => readTodos());

ipcMain.handle('add-todo', (_event, text) => {
  const todos = readTodos();
  const trimmed = String(text ?? '').trim();
  if (!trimmed) {
    return null;
  }
  const todo = { id: Date.now(), text: trimmed, done: false };
  todos.push(todo);
  writeTodos(todos);
  return todo;
});

ipcMain.handle('toggle-todo', (_event, id) => {
  const todos = readTodos();
  const i = todos.findIndex((t) => t.id === id);
  if (i === -1) {
    throw new Error('Tâche introuvable');
  }
  todos[i].done = !todos[i].done;
  writeTodos(todos);
  return todos[i];
});

ipcMain.handle('delete-todo', (_event, id) => {
  const todos = readTodos().filter((t) => t.id !== id);
  writeTodos(todos);
});

ipcMain.handle('clear-completed', () => {
  const todos = readTodos().filter((t) => !t.done);
  writeTodos(todos);
});
