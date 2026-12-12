import { randomUUID } from "node:crypto";
import { db, seedTasks } from "./db.js";

function rowToTask(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    priority: row.priority,
    dueDate: row.due_date,
    notes: row.notes,
    done: Boolean(row.done),
    createdAt: row.created_at,
  };
}

export function listTasks() {
  return db
    .prepare("SELECT * FROM tasks ORDER BY created_at DESC")
    .all()
    .map(rowToTask);
}

export function getTask(id) {
  return rowToTask(db.prepare("SELECT * FROM tasks WHERE id = ?").get(id));
}

export function createTask(data) {
  const id = randomUUID();
  const createdAt = Date.now();

  db.prepare(`
    INSERT INTO tasks (id, title, category, priority, due_date, notes, done, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    data.title,
    data.category ?? "Project",
    data.priority ?? "medium",
    data.dueDate ?? "",
    data.notes ?? "",
    data.done ? 1 : 0,
    createdAt
  );

  return getTask(id);
}

export function updateTask(id, patch) {
  const current = getTask(id);
  if (!current) return null;

  const next = { ...current, ...patch };

  db.prepare(`
    UPDATE tasks
    SET title = ?, category = ?, priority = ?, due_date = ?, notes = ?, done = ?
    WHERE id = ?
  `).run(
    next.title,
    next.category,
    next.priority,
    next.dueDate,
    next.notes,
    next.done ? 1 : 0,
    id
  );

  return getTask(id);
}

export function deleteTask(id) {
  const result = db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
  return result.changes > 0;
}

export function deleteCompleted() {
  db.prepare("DELETE FROM tasks WHERE done = 1").run();
  return listTasks();
}

export function resetTasks() {
  db.prepare("DELETE FROM tasks").run();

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

  return listTasks();
}
