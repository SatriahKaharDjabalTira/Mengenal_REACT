import { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import { PRIORITY_LABEL } from "../constants";
import { formatDate, isOverdue, isDueToday } from "../utils/date";
import TaskForm from "./TaskForm";

export default function TaskItem({ task }) {
  const { toggleTask, deleteTask, updateTask } = useTasks();
  const [editing, setEditing] = useState(false);

  const overdue = isOverdue(task);
  const dueToday = isDueToday(task);

  if (editing) {
    return (
      <div className="task-item editing">
        <TaskForm
          initial={task}
          variant="stacked"
          onSubmit={(patch) => {
            updateTask(task.id, patch);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className={`task-item${overdue ? " overdue" : ""}`}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => toggleTask(task.id)}
        aria-label={`Tandai ${task.title}`}
      />

      <div className="task-info">
        <strong className={task.done ? "done" : ""}>{task.title}</strong>
        <div className="task-meta">
          <span className="chip category">{task.category}</span>
          <span className={`chip priority ${task.priority}`}>
            {PRIORITY_LABEL[task.priority] ?? "Sedang"}
          </span>
          {task.dueDate && (
            <span
              className={`chip due${overdue ? " overdue" : ""}${
                dueToday ? " today" : ""
              }`}
            >
              {overdue ? "⚠ " : "📅 "}
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
        {task.notes && <small className="task-notes">{task.notes}</small>}
      </div>

      <span className={task.done ? "status selesai" : "status proses"}>
        {task.done ? "Selesai" : "Proses"}
      </span>

      <div className="task-actions">
        <button
          className="icon-btn"
          type="button"
          onClick={() => setEditing(true)}
          aria-label="Edit tugas"
        >
          ✎
        </button>
        <button
          className="icon-btn danger"
          type="button"
          onClick={() => deleteTask(task.id)}
          aria-label="Hapus tugas"
        >
          🗑
        </button>
      </div>
    </div>
  );
}
