import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express from "express";
import * as repo from "./tasksRepo.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;

const app = express();
const allowedPriority = new Set(["low", "medium", "high"]);

app.use(cors());
app.use(express.json());

function sanitizeTask(body = {}) {
  const data = {};
  if (typeof body.title === "string") data.title = body.title.trim();
  if (typeof body.category === "string") data.category = body.category.trim();
  if (typeof body.priority === "string" && allowedPriority.has(body.priority)) {
    data.priority = body.priority;
  }
  if (typeof body.dueDate === "string") data.dueDate = body.dueDate;
  if (typeof body.notes === "string") data.notes = body.notes;
  if (typeof body.done === "boolean") data.done = body.done;
  return data;
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.get("/api/tasks", (req, res) => {
  res.json(repo.listTasks());
});

app.post("/api/tasks", (req, res) => {
  const data = sanitizeTask(req.body);
  if (!data.title) {
    return res.status(400).json({ error: "Judul tugas wajib diisi." });
  }
  res.status(201).json(repo.createTask(data));
});

app.post("/api/tasks/reset", (req, res) => {
  res.json(repo.resetTasks());
});

app.delete("/api/tasks/completed", (req, res) => {
  res.json(repo.deleteCompleted());
});

app.put("/api/tasks/:id", (req, res) => {
  const patch = sanitizeTask(req.body);
  if ("title" in patch && !patch.title) {
    return res.status(400).json({ error: "Judul tugas tidak boleh kosong." });
  }

  const updated = repo.updateTask(req.params.id, patch);
  if (!updated) {
    return res.status(404).json({ error: "Tugas tidak ditemukan." });
  }
  res.json(updated);
});

app.delete("/api/tasks/:id", (req, res) => {
  if (!repo.deleteTask(req.params.id)) {
    return res.status(404).json({ error: "Tugas tidak ditemukan." });
  }
  res.status(204).end();
});

const distDir = join(__dirname, "..", "dist");
if (existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) return next();
    res.sendFile(join(distDir, "index.html"));
  });
}

app.use((req, res) => {
  res.status(404).json({ error: "Endpoint tidak ditemukan." });
});

app.use((err, req, res, _next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Body JSON tidak valid." });
  }
  console.error(err);
  res.status(500).json({ error: "Terjadi kesalahan pada server." });
});

app.listen(PORT, () => {
  console.log(`TaskFlow API berjalan di http://localhost:${PORT}`);
});
