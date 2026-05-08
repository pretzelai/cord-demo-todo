import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "todos.db");

const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

export interface Todo {
  id: number;
  text: string;
  completed: number;
  created_at: string;
}

export function getAllTodos(): Todo[] {
  return db.prepare("SELECT * FROM todos ORDER BY created_at DESC").all() as Todo[];
}

export function createTodo(text: string): Todo {
  const stmt = db.prepare("INSERT INTO todos (text) VALUES (?)");
  const result = stmt.run(text);
  return db.prepare("SELECT * FROM todos WHERE id = ?").get(result.lastInsertRowid) as Todo;
}

export function toggleTodo(id: number): Todo | undefined {
  db.prepare("UPDATE todos SET completed = CASE WHEN completed = 0 THEN 1 ELSE 0 END WHERE id = ?").run(id);
  return db.prepare("SELECT * FROM todos WHERE id = ?").get(id) as Todo | undefined;
}

export function deleteTodo(id: number): void {
  db.prepare("DELETE FROM todos WHERE id = ?").run(id);
}
