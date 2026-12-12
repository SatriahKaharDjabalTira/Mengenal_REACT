import { useState } from "react";
import { CATEGORIES, PRIORITIES } from "../constants";

export default function TaskForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel = "+ Tambah Tugas",
  variant = "inline",
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(initial?.category ?? "Project");
  const [priority, setPriority] = useState(initial?.priority ?? "medium");
  const [dueDate, setDueDate] = useState(initial?.dueDate ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");

  const isEdit = Boolean(initial?.id);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    onSubmit({
      title: trimmed,
      category,
      priority,
      dueDate,
      notes: notes.trim(),
    });

    if (!isEdit) {
      setTitle("");
      setNotes("");
    }
  }

  return (
    <form
      className={variant === "stacked" ? "task-form stacked" : "task-form"}
      onSubmit={handleSubmit}
    >
      <div className="task-form-row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Masukkan nama pekerjaan..."
          aria-label="Nama tugas"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Kategori"
        >
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Prioritas"
        >
          {PRIORITIES.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          aria-label="Tenggat"
        />
      </div>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Catatan (opsional)"
        rows={variant === "stacked" ? 3 : 1}
        aria-label="Catatan"
      />

      <div className="task-form-actions">
        <button type="submit">{isEdit ? "Simpan Perubahan" : submitLabel}</button>
        {onCancel && (
          <button type="button" className="ghost" onClick={onCancel}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
