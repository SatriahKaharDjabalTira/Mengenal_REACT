import { randomUUID } from "node:crypto";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = process.env.DB_PATH ?? join(__dirname, "taskflow.db");

export const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS tasks (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Project',
    priority TEXT NOT NULL DEFAULT 'medium',
    due_date TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    done INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL
  );
`);

const seedTasks = [
  {
    title: "Mempelajari React JS",
    category: "Belajar",
    priority: "medium",
    done: false,
    offset: -3000,
  },
  {
    title: "Membuat desain dashboard",
    category: "Design",
    priority: "high",
    done: true,
    offset: -2000,
  },
  {
    title: "Menyelesaikan proyek TaskFlow",
    category: "Project",
    priority: "high",
    done: false,
    offset: -1000,
  },
];

export function seedTasksIfEmpty() {
  const { count } = db.prepare("SELECT COUNT(*) AS count FROM tasks").get();
  if (count > 0) return;

  const insert = db.prepare(`
    INSERT INTO tasks (id, title, category, priority, due_date, notes, done, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const now = Date.now();
  for (const task of seedTasks) {
    insert.run(
      randomUUID(),
      task.title,
      task.category,
      task.priority,
      "",
      "",
      task.done ? 1 : 0,
      now + task.offset
    );
  }
}

export { seedTasks };

seedTasksIfEmpty();
